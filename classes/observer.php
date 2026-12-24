<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

namespace local_evidencehub;

use core_competency\evidence;
use local_evidencehub\event\evidence_details_updated;
use local_evidencehub\event\validity_status_changed;
use local_evidencehub\local\alerts;
use local_evidencehub\local\details;
use local_evidencehub\local\meta;
use local_evidencehub\local\hub_kpis;
use local_evidencehub\local\policy;
use local_evidencehub\local\status_repository;
use local_evidencehub\privacy\provider;

/**
 * Keeps the details in step with core's evidence when it changes outside this plugin, decides
 * which (user, competency) pairs to recompute when something they depend on changes, and retires
 * the hub's cached KPIs when the set of pairs a template requires may have changed.
 *
 * Every recomputation goes through {@see status_repository}; an observer only picks the pairs. A pair
 * whose user is locked by another recomputation is queued, not lost; any other exception is left to
 * core's event manager, which reports it through debugging() and carries on with the request.
 *
 * @package    local_evidencehub
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class observer {
    /**
     * An evidence changed in tool_lp, a web service or this plugin's own form: a decided one goes
     * back to pending unless a verifier other than the owner changed it.
     *
     * Idempotent: only a verified or rejected row resets, so the details::save() that follows
     * this plugin's own core update finds the row pending and writes no second reset. A reset asks the
     * verifiers again ({@see alerts::request_verification()}). A reset that another writer of the row holds
     * back is queued, and the recomputation with it ({@see details::apply_edit_rule_or_queue()}).
     *
     * @param \core\event\competency_user_evidence_updated $event The event.
     * @return void
     */
    public static function user_evidence_updated(\core\event\competency_user_evidence_updated $event): void {
        $meta = details::get((int) $event->objectid);
        $decided = $meta !== null && (int) $meta->verifystatus !== meta::VERIFY_PENDING;
        if ($meta !== null && !details::apply_edit_rule_or_queue($meta, (int) $event->userid)) {
            return;
        }
        if ($decided && (int) $meta->verifystatus === meta::VERIFY_PENDING) {
            alerts::request_verification((int) $meta->id);
        }
        status_repository::recompute_for_userevidence((int) $event->objectid);
    }

    /**
     * An evidence was deleted: its details go with it; the trail stays, append-only.
     *
     * Core unlinked the competencies before this event, and each unlink recomputed its pair
     * ({@see self::evidence_created()}), so nothing is left to recompute here.
     *
     * @param \core\event\competency_user_evidence_deleted $event The event.
     * @return void
     */
    public static function user_evidence_deleted(\core\event\competency_user_evidence_deleted $event): void {
        global $DB;
        $DB->delete_records(details::TABLE, ['userevidenceid' => (int) $event->objectid]);
    }

    /**
     * A core evidence was written into a user competency's history: a link or an unlink of an
     * evidence of prior learning, or a rating, changes what proves that competency.
     *
     * The plugin's own log evidence is skipped: it is written by a recomputation, which would
     * otherwise start another one, and another.
     *
     * @param \core\event\competency_evidence_created $event The event.
     * @return void
     */
    public static function evidence_created(\core\event\competency_evidence_created $event): void {
        global $DB;
        $record = $DB->get_record(evidence::TABLE, ['id' => (int) $event->objectid]);
        if (!$record || $record->desccomponent === 'local_evidencehub') {
            return;
        }
        $userid = (int) $event->relateduserid;
        $competencyid = (int) $event->other['competencyid'];
        $core = $record->desccomponent === 'core_competency';
        $linked = $core && $record->descidentifier === 'evidence_evidenceofpriorlearninglinked';
        $unlinked = $core && $record->descidentifier === 'evidence_evidenceofpriorlearningunlinked';
        if ($linked && self::linked($userid, $competencyid, (string) $record->url, (int) $event->userid)) {
            return;
        }
        if ($linked || $unlinked || $record->grade !== null) {
            status_repository::recompute_or_queue($userid, $competencyid);
        }
    }

    /**
     * An evidence was linked to a competency: under a policy that requires verified evidence nobody has verified it
     * for that competency yet.
     *
     * A decided evidence goes back to pending by the rule of an edit, unless whoever linked it may decide on it, and
     * the other competencies it proves are recomputed with it, since the verification is the evidence's. The verifiers
     * are asked, also about an evidence that was pending already: the request queued when its details were entered
     * found no competency that needed one. A link that needs no verification changes nothing and asks nobody.
     *
     * @param int $userid The worker.
     * @param int $competencyid The competency.
     * @param string $url The link's address in core's history, which names the evidence.
     * @param int $actorid Who linked it.
     * @return bool Whether the pair's recomputation is taken care of: done with the evidence's others, or left to a
     *     queued reset.
     */
    private static function linked(int $userid, int $competencyid, string $url, int $actorid): bool {
        global $DB;
        $frameworkid = $DB->get_field('competency', 'competencyframeworkid', ['id' => $competencyid]);
        if ($frameworkid === false || !policy::resolve($competencyid, (int) $frameworkid)->requireverified) {
            return false;
        }
        $sql = "SELECT uec.userevidenceid
                  FROM {competency_userevidencecomp} uec
                  JOIN {competency_userevidence} ue ON ue.id = uec.userevidenceid
                 WHERE ue.userid = :userid AND uec.competencyid = :competencyid
              ORDER BY uec.id DESC";
        $candidates = array_map('intval', $DB->get_fieldset_sql($sql, ['userid' => $userid, 'competencyid' => $competencyid]));
        // A site may resolve core's competency addresses its own way ({@see \core_competency\url}): when this one
        // names no evidence of the pair, the newest link is the one just made.
        $named = $url === '' ? 0 : (int) (new \moodle_url($url))->get_param('id');
        $userevidenceid = in_array($named, $candidates, true) ? $named : (int) reset($candidates);
        $meta = details::get($userevidenceid);
        if ($meta === null) {
            return false;
        }
        if (!details::apply_edit_rule_or_queue($meta, $actorid)) {
            return true;
        }
        if ((int) $meta->verifystatus !== meta::VERIFY_PENDING) {
            return false;
        }
        alerts::request_verification((int) $meta->id);
        status_repository::recompute_for_userevidence($userevidenceid);
        return true;
    }

    /**
     * A user competency was rated, in a plan, a course or on its own.
     *
     * The rating also lands as an evidence row, so the pair is recomputed twice; a recomputation is
     * idempotent and the second finds nothing to change.
     *
     * @param \core\event\base $event competency_user_competency_rated, _rated_in_plan or _rated_in_course.
     * @return void
     */
    public static function user_competency_rated(\core\event\base $event): void {
        global $DB;
        // The plain rated event names only the user competency; the other two carry the competency.
        $competencyid = $event->other['competencyid']
            ?? $DB->get_field('competency_usercomp', 'competencyid', ['id' => (int) $event->objectid]);
        if ($competencyid) {
            status_repository::recompute_or_queue((int) $event->relateduserid, (int) $competencyid);
        }
    }

    /**
     * The details of an evidence were entered, changed, verified or rejected.
     *
     * @param \core\event\base $event evidence_details_updated, evidence_verified or evidence_rejected.
     * @return void
     */
    public static function details_changed(\core\event\base $event): void {
        status_repository::recompute_for_userevidence((int) $event->other['userevidenceid']);
        // The deciding evidence's type or verification may change without the status row changing, and the
        // report summary's stored filters read both. Events fire for an edit, never for the weekly reconcile,
        // which calls the repository directly.
        hub_kpis::bump_report_generation();
    }

    /**
     * The details of an evidence were entered or changed: when they are pending, the verifiers are asked.
     *
     * The stored row decides (the event's snapshot): a verifier's own edit leaves a decided row decided.
     *
     * @param evidence_details_updated $event The event.
     * @return void
     */
    public static function details_updated(evidence_details_updated $event): void {
        $meta = $event->get_record_snapshot(details::TABLE, (int) $event->objectid);
        if ($meta && (int) $meta->verifystatus === meta::VERIFY_PENDING) {
            alerts::request_verification((int) $meta->id);
        }
    }

    /**
     * A pair's status changed: the worker is told when it entered due, critical or expired.
     *
     * Registered as an external observer (internal false), so core runs it only once every open
     * transaction committed, and never for a change that rolled back.
     *
     * @param validity_status_changed $event The event.
     * @return void
     */
    public static function validity_status_changed(validity_status_changed $event): void {
        alerts::validity_changed($event);
    }

    /**
     * A competency was deleted: its statuses and its own policy go with it.
     *
     * @param \core\event\competency_deleted $event The event.
     * @return void
     */
    public static function competency_deleted(\core\event\competency_deleted $event): void {
        global $DB;
        $DB->delete_records(status_repository::TABLE, ['competencyid' => (int) $event->objectid]);
        $DB->delete_records(policy::TABLE, ['competencyid' => (int) $event->objectid]);
        hub_kpis::bump_generation();
    }

    /**
     * A framework was deleted: its policies go; each of its competencies' own deleted event cleans the rest.
     *
     * @param \core\event\competency_framework_deleted $event The event.
     * @return void
     */
    public static function competency_framework_deleted(\core\event\competency_framework_deleted $event): void {
        global $DB;
        $DB->delete_records(policy::TABLE, ['frameworkid' => (int) $event->objectid]);
    }

    /**
     * A user was deleted: their statuses, the details of their evidence and their stored filter values of the
     * plugin's reports go.
     *
     * Core deletes the evidence itself without an event ({@see \core_competency\api::hook_user_deleted()}), so
     * {@see self::user_evidence_deleted()} never runs for it. The trail and the dossiers stay, as records of what was
     * decided and issued; a deletion request still reaches them after core's cleanup removed the user context
     * ({@see provider::get_contexts_for_userid()}).
     *
     * @param \core\event\user_deleted $event The event.
     * @return void
     */
    public static function user_deleted(\core\event\user_deleted $event): void {
        global $DB;
        $DB->delete_records(status_repository::TABLE, ['userid' => (int) $event->objectid]);
        $DB->delete_records(details::TABLE, ['userid' => (int) $event->objectid]);
        hub_kpis::bump_generation();
        provider::delete_stored_filters((int) $event->objectid);
    }

    /**
     * Something the hub's base set depends on changed: a plan's status or template, a cohort's
     * members, a user's name or suspension. The cached KPIs are retired; nothing is recomputed.
     *
     * @param \core\event\base $event A plan, cohort or user event (db/events.php lists them).
     * @return void
     */
    public static function base_set_changed(\core\event\base $event): void {
        hub_kpis::bump_generation();
    }
}
