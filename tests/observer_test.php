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

/**
 * Tests for the observers of core's evidence events.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace local_evidencehub;

use core_competency\api;
use local_evidencehub\local\audit;
use local_evidencehub\local\details;
use local_evidencehub\local\meta;
use local_evidencehub\local\policy;
use local_evidencehub\local\status;
use local_evidencehub\local\status_repository;
use local_evidencehub\task\recompute_scope;
use local_evidencehub\task\reset_decision;
use local_evidencehub\tests\held_lock_factory;
use local_evidencehub\tests\scenario;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;

/**
 * A change made in tool_lp resets a decided evidence; a deletion drops its details, not its trail;
 * whatever an evidence, a link or a rating changes is recomputed, and deletions clean up.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(observer::class)]
#[CoversClass(reset_decision::class)]
final class observer_test extends \advanced_testcase {
    use scenario;

    /** @var \stdClass The worker. */
    private \stdClass $worker;

    /** @var \stdClass A verifier who may also manage the worker's evidence. */
    private \stdClass $verifier;

    #[\Override]
    protected function setUp(): void {
        parent::setUp();
        $this->resetAfterTest();
        // PostgreSQL runs each test inside a transaction, which holds back the observers that recompute until it ends.
        $this->preventResetByRollback();
        set_config('enabled', 1, 'core_competency');
        $this->worker = $this->user_with();
        $this->verifier = $this->user_with([
            'local/evidencehub:verify',
            'moodle/competency:userevidenceview',
            'moodle/competency:userevidencemanage',
        ]);
    }

    /**
     * A verified evidence of the worker.
     *
     * @return \stdClass The meta row.
     */
    private function verified(): \stdClass {
        $ue = $this->evidence_of((int) $this->worker->id);
        $this->setUser($this->worker);
        $meta = details::save($ue, $this->details_data());
        $this->setUser($this->verifier);
        return details::verify((int) $meta->id, $this->seen((int) $meta->id));
    }

    /**
     * Rename the evidence the way tool_lp's edit page does.
     *
     * @param \stdClass $meta The meta row.
     * @return void
     */
    private function rename_in_tool_lp(\stdClass $meta): void {
        api::update_user_evidence((object) ['id' => (int) $meta->userevidenceid, 'name' => 'Renamed in tool_lp']);
    }

    /**
     * The owner's change in tool_lp sends the verified details back to pending.
     *
     * @return void
     */
    public function test_an_owners_change_in_tool_lp_resets(): void {
        $meta = $this->verified();
        $this->setUser($this->worker);
        $this->rename_in_tool_lp($meta);
        $this->assertSame(meta::VERIFY_PENDING, (int) details::get((int) $meta->userevidenceid)->verifystatus);
        $trail = $this->trail((int) $meta->id);
        $this->assertSame([audit::ACTION_RESET, (int) $this->worker->id], end($trail));
    }

    /**
     * Control: the same change by a verifier other than the owner keeps the decision.
     *
     * @return void
     */
    public function test_a_verifiers_change_in_tool_lp_keeps_the_decision(): void {
        $meta = $this->verified();
        $this->setUser($this->verifier);
        $this->rename_in_tool_lp($meta);
        $this->assertSame(meta::VERIFY_VERIFIED, (int) details::get((int) $meta->userevidenceid)->verifystatus);
        $this->assertNotContains(audit::ACTION_RESET, array_column($this->trail((int) $meta->id), 0));
    }

    /**
     * A verified evidence of a sensitive type of the worker, verified by a holder of viewsensitive.
     *
     * @return \stdClass The meta row.
     */
    private function verified_sensitive(): \stdClass {
        $ue = $this->evidence_of((int) $this->worker->id);
        $this->setUser($this->worker);
        $meta = details::save($ue, $this->details_data(['typeid' => $this->type_id('aso'), 'expirydate' => 20270115]));
        $this->setUser($this->user_with([
            'local/evidencehub:verify',
            'moodle/competency:userevidenceview',
            'local/evidencehub:viewsensitive',
        ]));
        return details::verify((int) $meta->id, $this->seen((int) $meta->id));
    }

    /**
     * A verifier who may not read the sensitive details changes the evidence in tool_lp: the decision is not
     * theirs to keep, so the details go back to pending with a reset row of theirs in the trail.
     *
     * @return void
     */
    public function test_a_change_in_tool_lp_without_viewsensitive_resets_sensitive_details(): void {
        $meta = $this->verified_sensitive();
        $this->setUser($this->verifier);
        $this->rename_in_tool_lp($meta);
        $this->assertSame(meta::VERIFY_PENDING, (int) details::get((int) $meta->userevidenceid)->verifystatus);
        $trail = $this->trail((int) $meta->id);
        $this->assertSame([audit::ACTION_RESET, (int) $this->verifier->id], end($trail));
    }

    /**
     * Control: the same verifier holding viewsensitive changes it in tool_lp and the decision stays.
     *
     * @return void
     */
    public function test_a_change_in_tool_lp_with_viewsensitive_keeps_sensitive_details(): void {
        $meta = $this->verified_sensitive();
        $this->grant($this->verifier, ['local/evidencehub:viewsensitive']);
        $this->setUser($this->verifier);
        $this->rename_in_tool_lp($meta);
        $this->assertSame(meta::VERIFY_VERIFIED, (int) details::get((int) $meta->userevidenceid)->verifystatus);
        $this->assertNotContains(audit::ACTION_RESET, array_column($this->trail((int) $meta->id), 0));
    }

    /**
     * Deleting the evidence drops its details and keeps the trail; another evidence keeps its details.
     *
     * @return void
     */
    public function test_deleting_the_evidence_drops_its_details_only(): void {
        global $DB;
        $meta = $this->verified();
        $kept = $this->verified();
        $this->setUser($this->worker);
        api::delete_user_evidence((int) $meta->userevidenceid);

        $this->assertNull(details::get((int) $meta->userevidenceid));
        $this->assertNotNull(details::get((int) $kept->userevidenceid));
        $this->assertSame(2, $DB->count_records('local_evidencehub_audit', ['metaid' => $meta->id]));
    }

    /**
     * A framework and a competency of it.
     *
     * @return array [framework, competency].
     */
    private function competency(): array {
        $generator = $this->getDataGenerator()->get_plugin_generator('core_competency');
        $framework = $generator->create_framework();
        return [$framework, $generator->create_competency(['competencyframeworkid' => $framework->get('id')])];
    }

    /**
     * A competency of a new framework whose policy counts verified evidence only.
     *
     * @return int The competency id; the administrator is the current user afterwards.
     */
    private function regulatory_competency(): int {
        [$framework, $competency] = $this->competency();
        $this->setAdminUser();
        policy::save((object) [
            'frameworkid' => (int) $framework->get('id'),
            'competencyid' => 0,
            'kind' => policy::KIND_REGULATORY,
            'requireverified' => 1,
            'requireproficiency' => 0,
            'minhours' => null,
            'alert1' => 60,
            'alert2' => 30,
            'gracedays' => 0,
            'cyclemonths' => 0,
            'onexpiry' => policy::ONEXPIRY_LOG,
        ]);
        return (int) $competency->get('id');
    }

    /**
     * An evidence of the worker linked to a regulatory competency and then verified for it.
     *
     * @return array [the meta row, the competency id].
     */
    private function verified_for_a_competency(): array {
        $competencyid = $this->regulatory_competency();
        $ue = $this->evidence_of((int) $this->worker->id);
        $this->setUser($this->worker);
        api::create_user_evidence_competency($ue, $competencyid);
        $meta = details::save($ue, $this->details_data(['expirydate' => 20990115]));
        $this->setUser($this->verifier);
        $meta = details::verify((int) $meta->id, $this->seen((int) $meta->id));
        $this->assertSame(status::STATUS_VALID, $this->status_of($competencyid));
        return [$meta, $competencyid];
    }

    /**
     * The stored status of the worker for a competency.
     *
     * @param int $competencyid The competency.
     * @return int|null The status, or null without a row.
     */
    private function status_of(int $competencyid): ?int {
        global $DB;
        $status = $DB->get_field(status_repository::TABLE, 'status', [
            'userid' => $this->worker->id,
            'competencyid' => $competencyid,
        ]);
        return $status === false ? null : (int) $status;
    }

    /**
     * Linking an evidence in core recomputes the pair; unlinking it removes the status.
     *
     * @return void
     */
    public function test_link_and_unlink_recompute(): void {
        [, $competency] = $this->competency();
        $competencyid = (int) $competency->get('id');
        $ue = $this->evidence_of((int) $this->worker->id);
        $this->setAdminUser();
        api::create_user_evidence_competency($ue, $competencyid);
        $this->assertSame(status::STATUS_UNVERIFIED, $this->status_of($competencyid));
        api::delete_user_evidence_competency($ue, $competencyid);
        $this->assertNull($this->status_of($competencyid));
    }

    /**
     * A pair whose user another recomputation holds is queued, not lost; the queued task stores it.
     *
     * @return void
     */
    public function test_a_locked_user_queues_the_pair(): void {
        [, $competency] = $this->competency();
        $competencyid = (int) $competency->get('id');
        $ue = $this->evidence_of((int) $this->worker->id);
        $this->setAdminUser();
        held_lock_factory::while_held([(int) $this->worker->id], function () use ($ue, $competencyid): void {
            api::create_user_evidence_competency($ue, $competencyid);
        });
        $this->assertNull($this->status_of($competencyid));
        $queued = array_map(
            fn($task) => $task->get_custom_data(),
            array_values(\core\task\manager::get_adhoc_tasks(recompute_scope::class))
        );
        $this->assertEquals([(object) ['userid' => (int) $this->worker->id, 'competencyid' => $competencyid]], $queued);

        ob_start();
        $this->runAdhocTasks(recompute_scope::class);
        $output = ob_get_clean();
        $expected = "Recomputed the validity of user {$this->worker->id} in competency $competencyid";
        $this->assertStringContainsString($expected, $output);
        $this->assertSame(status::STATUS_UNVERIFIED, $this->status_of($competencyid));
    }

    /**
     * A rating recomputes the pair: a proficient rating proves a technical competency.
     *
     * @return void
     */
    public function test_a_rating_recomputes(): void {
        [, $competency] = $this->competency();
        $competencyid = (int) $competency->get('id');
        $this->setAdminUser();
        api::grade_competency((int) $this->worker->id, $competencyid, 4);
        $this->assertSame(status::STATUS_VALID, $this->status_of($competencyid));
    }

    /**
     * The rated event alone recomputes the pair, the plain one naming only the user competency.
     *
     * @return void
     */
    public function test_a_rated_event_alone_recomputes(): void {
        [, $competency] = $this->competency();
        $generator = $this->getDataGenerator()->get_plugin_generator('core_competency');
        // Written without events: only the triggered one below reaches the observers.
        $uc = $generator->create_user_competency([
            'userid' => $this->worker->id,
            'competencyid' => $competency->get('id'),
            'grade' => 4,
            'proficiency' => 1,
        ]);
        $rating = ['usercompetencyid' => $uc->get('id'), 'action' => \core_competency\evidence::ACTION_OVERRIDE, 'grade' => 4];
        $generator->create_evidence($rating);
        $this->assertNull($this->status_of((int) $competency->get('id')));
        \core\event\competency_user_competency_rated::create_from_user_competency($uc)->trigger();
        $this->assertSame(status::STATUS_VALID, $this->status_of((int) $competency->get('id')));
    }

    /**
     * The plugin's own log entry never starts a recomputation; a foreign entry with a grade does.
     *
     * @return void
     */
    public function test_the_plugins_own_log_entry_does_not_recompute(): void {
        global $DB;
        [, $competency] = $this->competency();
        $competencyid = (int) $competency->get('id');
        $ue = $this->evidence_of((int) $this->worker->id);
        $this->setAdminUser();
        api::create_user_evidence_competency($ue, $competencyid);
        $context = \context_user::instance((int) $this->worker->id);
        $DB->delete_records(status_repository::TABLE, ['competencyid' => $competencyid]);

        // Even with a grade, which the plugin's own entries never carry, a row of its component is skipped.
        api::add_evidence(
            (int) $this->worker->id,
            $competencyid,
            $context,
            \core_competency\evidence::ACTION_OVERRIDE,
            'evidence_status_valid',
            'local_evidencehub',
            null,
            false,
            null,
            1
        );
        $this->assertNull($this->status_of($competencyid), 'The plugin\'s own log entry started a recomputation.');

        // Control: a foreign entry without a grade does nothing either; one with a grade recomputes.
        api::add_evidence(
            (int) $this->worker->id,
            $competencyid,
            $context,
            \core_competency\evidence::ACTION_LOG,
            'evidence_manualoverride',
            'core_competency'
        );
        $this->assertNull($this->status_of($competencyid));
        api::add_evidence(
            (int) $this->worker->id,
            $competencyid,
            $context,
            \core_competency\evidence::ACTION_OVERRIDE,
            'evidence_manualoverride',
            'core_competency',
            null,
            false,
            null,
            1
        );
        $this->assertNotNull($this->status_of($competencyid));
    }

    /**
     * Entering, verifying and changing details recompute every linked competency.
     *
     * @return void
     */
    public function test_details_events_recompute(): void {
        $competencyid = $this->regulatory_competency();
        $ue = $this->evidence_of((int) $this->worker->id);
        api::create_user_evidence_competency($ue, $competencyid);
        $this->setUser($this->worker);
        $meta = details::save($ue, $this->details_data(['expirydate' => 20990115]));
        $this->assertSame(status::STATUS_UNVERIFIED, $this->status_of($competencyid));

        $this->setUser($this->verifier);
        details::verify((int) $meta->id, $this->seen((int) $meta->id));
        $this->assertSame(status::STATUS_VALID, $this->status_of($competencyid));

        details::reject((int) $meta->id, $this->seen((int) $meta->id), 'Unreadable.');
        $this->assertSame(status::STATUS_UNVERIFIED, $this->status_of($competencyid));
    }

    /**
     * A change in tool_lp recomputes the linked competencies too.
     *
     * @return void
     */
    public function test_a_change_in_tool_lp_recomputes(): void {
        global $DB;
        [, $competency] = $this->competency();
        $competencyid = (int) $competency->get('id');
        $ue = $this->evidence_of((int) $this->worker->id);
        $this->setAdminUser();
        api::create_user_evidence_competency($ue, $competencyid);
        $DB->delete_records(status_repository::TABLE, ['competencyid' => $competencyid]);
        api::update_user_evidence((object) ['id' => (int) $ue->get('id'), 'name' => 'Renamed in tool_lp']);
        $this->assertSame(status::STATUS_UNVERIFIED, $this->status_of($competencyid));
    }

    /**
     * Deleting a competency drops its statuses and its policy; deleting a framework drops its
     * policies; deleting a user drops their statuses. Other rows stay.
     *
     * @return void
     */
    public function test_deletions_clean_up(): void {
        global $DB;
        $records = $this->getDataGenerator()->get_plugin_generator('local_evidencehub');
        [$framework, $competency] = $this->competency();
        [$keptframework, $kept] = $this->competency();
        $other = $this->user_with();
        foreach ([$competency, $kept] as $item) {
            $records->create_status(['userid' => $other->id, 'competencyid' => $item->get('id')]);
            $DB->insert_record(policy::TABLE, (object) [
                'frameworkid' => $item->get('competencyframeworkid'),
                'competencyid' => $item->get('id'),
                'kind' => policy::KIND_TECHNICAL,
                'timecreated' => time(),
                'timemodified' => time(),
            ]);
        }
        $DB->insert_record(policy::TABLE, (object) [
            'frameworkid' => $framework->get('id'),
            'competencyid' => 0,
            'kind' => policy::KIND_TECHNICAL,
            'timecreated' => time(),
            'timemodified' => time(),
        ]);
        $this->setAdminUser();

        api::delete_competency((int) $competency->get('id'));
        $this->assertFalse($DB->record_exists(status_repository::TABLE, ['competencyid' => $competency->get('id')]));
        $this->assertFalse($DB->record_exists(policy::TABLE, ['competencyid' => $competency->get('id')]));
        $this->assertTrue($DB->record_exists(status_repository::TABLE, ['competencyid' => $kept->get('id')]));
        $this->assertTrue($DB->record_exists(policy::TABLE, ['competencyid' => $kept->get('id')]));

        api::delete_framework((int) $framework->get('id'));
        $this->assertFalse($DB->record_exists(policy::TABLE, ['frameworkid' => $framework->get('id')]));
        $this->assertTrue($DB->record_exists(policy::TABLE, ['frameworkid' => $keptframework->get('id')]));

        $records->create_status(['userid' => $this->worker->id, 'competencyid' => $kept->get('id')]);
        delete_user($other);
        $this->assertFalse($DB->record_exists(status_repository::TABLE, ['userid' => $other->id]));
        $this->assertTrue($DB->record_exists(status_repository::TABLE, ['userid' => $this->worker->id]));
    }

    /**
     * A worker links a verified evidence to another competency that needs verified evidence: nobody verified it for
     * that one, so the decision goes back to pending, with the worker's reset in the trail, and neither competency
     * counts as met. A verifier who links it decides by doing so, and both do.
     *
     * @return void
     */
    public function test_a_link_made_after_the_verification_is_not_verified(): void {
        [$meta, $first] = $this->verified_for_a_competency();
        $second = $this->regulatory_competency();
        $this->setUser($this->worker);
        api::create_user_evidence_competency((int) $meta->userevidenceid, $second);

        $this->assertSame(status::STATUS_UNVERIFIED, $this->status_of($second), 'An unverified link counted.');
        $this->assertSame(meta::VERIFY_PENDING, (int) details::get((int) $meta->userevidenceid)->verifystatus);
        $this->assertSame(status::STATUS_UNVERIFIED, $this->status_of($first), 'The first pair kept a stale status.');
        $trail = $this->trail((int) $meta->id);
        $this->assertSame([audit::ACTION_RESET, (int) $this->worker->id], end($trail));

        [$meta, $first] = $this->verified_for_a_competency();
        $second = $this->regulatory_competency();
        $this->setUser($this->verifier);
        api::create_user_evidence_competency((int) $meta->userevidenceid, $second);
        $this->assertSame(status::STATUS_VALID, $this->status_of($second));
        $this->assertSame(status::STATUS_VALID, $this->status_of($first));
        $this->assertNotContains(audit::ACTION_RESET, array_column($this->trail((int) $meta->id), 0));
    }

    /**
     * A link to a competency that counts unverified evidence, and an unlink, keep the decision.
     *
     * @return void
     */
    public function test_a_link_that_needs_no_verification_keeps_the_decision(): void {
        [$meta, $first] = $this->verified_for_a_competency();
        [, $technical] = $this->competency();
        $this->setUser($this->worker);
        api::create_user_evidence_competency((int) $meta->userevidenceid, (int) $technical->get('id'));
        $this->assertSame(status::STATUS_VALID, $this->status_of((int) $technical->get('id')));
        api::delete_user_evidence_competency((int) $meta->userevidenceid, (int) $technical->get('id'));
        $this->assertNull($this->status_of((int) $technical->get('id')));
        $this->assertSame(meta::VERIFY_VERIFIED, (int) details::get((int) $meta->userevidenceid)->verifystatus);
        $this->assertSame(status::STATUS_VALID, $this->status_of($first));
    }

    /**
     * The link resets the evidence it names, not another one of the same pair; a site whose addresses name no
     * evidence resets the one linked last.
     *
     * @return void
     */
    public function test_the_link_resets_the_evidence_it_is_about(): void {
        [$older] = $this->verified_for_a_competency();
        [$newer] = $this->verified_for_a_competency();
        $competencyid = $this->regulatory_competency();
        $generator = $this->getDataGenerator()->get_plugin_generator('core_competency');
        foreach ([$older, $newer] as $meta) {
            // Written without core's history entry, so each entry below is the only thing the observer sees.
            $generator->create_user_evidence_competency([
                'userevidenceid' => $meta->userevidenceid,
                'competencyid' => $competencyid,
            ]);
        }
        $log = function (string $url) use ($competencyid): void {
            api::add_evidence(
                (int) $this->worker->id,
                $competencyid,
                \context_user::instance((int) $this->worker->id),
                \core_competency\evidence::ACTION_LOG,
                'evidence_evidenceofpriorlearninglinked',
                'core_competency',
                'Linked',
                false,
                $url
            );
        };
        $state = fn(\stdClass $meta): int => (int) details::get((int) $meta->userevidenceid)->verifystatus;
        $this->setUser($this->worker);
        $log(\core_competency\url::user_evidence((int) $older->userevidenceid)->out(false));
        $this->assertSame([meta::VERIFY_PENDING, meta::VERIFY_VERIFIED], [$state($older), $state($newer)]);
        $log('https://example.com/portfolio/evidence');
        $this->assertSame(meta::VERIFY_PENDING, $state($newer));
    }

    /**
     * The changes that reset a decision.
     *
     * @return array Case name => [what the worker does].
     */
    public static function resetting_changes(): array {
        return ['a new link' => ['link'], 'an edit in tool_lp' => ['edit']];
    }

    /**
     * While another writer holds the details, the reset is queued and the pair keeps from counting the change; the
     * task resets it. A decision taken after the change was made on the changed evidence, so the task leaves it.
     *
     * @param string $change What the worker does.
     * @return void
     */
    #[DataProvider('resetting_changes')]
    public function test_a_reset_that_finds_the_details_locked_is_queued(string $change): void {
        [$meta] = $this->verified_for_a_competency();
        $second = $this->regulatory_competency();
        $this->setUser($this->worker);
        $make = fn() => $change === 'link'
            ? api::create_user_evidence_competency((int) $meta->userevidenceid, $second)
            : $this->rename_in_tool_lp($meta);
        held_lock_factory::while_resources_held(['meta_' . $meta->id], $make);
        $this->assertSame(meta::VERIFY_VERIFIED, (int) details::get((int) $meta->userevidenceid)->verifystatus);
        $this->assertNull($this->status_of($second), 'The link counted before its reset.');
        $this->assertCount(1, \core\task\manager::get_adhoc_tasks(reset_decision::class));

        ob_start();
        $this->runAdhocTasks(reset_decision::class);
        ob_end_clean();
        $this->assertSame(meta::VERIFY_PENDING, (int) details::get((int) $meta->userevidenceid)->verifystatus);
        $trail = $this->trail((int) $meta->id);
        $this->assertSame([audit::ACTION_RESET, (int) $this->worker->id], end($trail));
        if ($change === 'link') {
            $this->assertSame(status::STATUS_UNVERIFIED, $this->status_of($second));
        }

        $this->setUser($this->verifier);
        $decided = details::verify((int) $meta->id, $this->seen((int) $meta->id));
        $before = (int) $decided->timeverified - 1;
        $this->assertFalse(details::reset_decided_before($decided, (int) $this->worker->id, $before));
        $this->assertSame(meta::VERIFY_VERIFIED, (int) details::get((int) $meta->userevidenceid)->verifystatus);
    }

    /**
     * Control: a verifier's own change that finds the details locked has nothing to reset, so nothing is queued.
     *
     * @return void
     */
    public function test_a_verifiers_change_to_locked_details_queues_nothing(): void {
        [$meta] = $this->verified_for_a_competency();
        $this->setUser($this->verifier);
        held_lock_factory::while_resources_held(['meta_' . $meta->id], fn() => $this->rename_in_tool_lp($meta));
        $this->assertSame([], \core\task\manager::get_adhoc_tasks(reset_decision::class));
        $this->assertSame(meta::VERIFY_VERIFIED, (int) details::get((int) $meta->userevidenceid)->verifystatus);
    }

    /**
     * Deleting an account deletes the details of the worker's evidence, which core deletes without an event; the
     * trail stays, and so do another worker's details.
     *
     * @return void
     */
    public function test_deleting_a_user_deletes_their_details(): void {
        global $DB;
        $meta = $this->verified();
        $other = $this->getDataGenerator()->get_plugin_generator('local_evidencehub')->create_meta([
            'userid' => $this->verifier->id,
        ]);
        delete_user($this->worker);
        $this->assertFalse($DB->record_exists('competency_userevidence', ['id' => $meta->userevidenceid]));
        $this->assertFalse($DB->record_exists(details::TABLE, ['id' => $meta->id]), 'The details outlived the evidence.');
        $this->assertTrue($DB->record_exists(details::TABLE, ['id' => $other->id]));
        $this->assertSame(2, $DB->count_records('local_evidencehub_audit', ['metaid' => $meta->id]));
    }

    /**
     * An owner's edit in tool_lp, which core announces outside any transaction, is judged before its pairs are worked
     * out: they no longer count the decision it took back.
     *
     * @return void
     */
    public function test_an_edit_recomputes_after_its_reset(): void {
        [$meta, $competencyid] = $this->verified_for_a_competency();
        $this->setUser($this->worker);
        $this->rename_in_tool_lp($meta);
        $this->assertSame(status::STATUS_UNVERIFIED, $this->status_of($competencyid));
    }

    /**
     * Whatever a transaction changes is recomputed once it committed, never inside it: the lock of a recomputation
     * covers its own commit, and its failure cannot roll the change back. A change that rolls back recomputes nothing.
     *
     * @return void
     */
    public function test_nothing_is_recomputed_inside_a_transaction(): void {
        global $DB;
        [, $competency] = $this->competency();
        $competencyid = (int) $competency->get('id');
        $ue = $this->evidence_of((int) $this->worker->id);
        $this->setAdminUser();

        $transaction = $DB->start_delegated_transaction();
        api::create_user_evidence_competency($ue, $competencyid);
        $meta = details::save($ue, $this->details_data(['expirydate' => 20990115]));
        api::update_user_evidence((object) ['id' => (int) $ue->get('id'), 'name' => 'Renamed']);
        api::grade_competency((int) $this->worker->id, $competencyid, 4);
        $this->setUser($this->verifier);
        details::verify((int) $meta->id, $this->seen((int) $meta->id));
        $this->assertNull($this->status_of($competencyid), 'A pair was recomputed inside the transaction.');
        $transaction->allow_commit();
        $this->assertSame(status::STATUS_VALID, $this->status_of($competencyid));

        [, $second] = $this->competency();
        $this->setAdminUser();
        $transaction = $DB->start_delegated_transaction();
        api::create_user_evidence_competency($ue, (int) $second->get('id'));
        try {
            $transaction->rollback(new \moodle_exception('error'));
        } catch (\moodle_exception $e) {
            $this->assertSame('error', $e->errorcode);
        }
        $this->assertNull($this->status_of((int) $second->get('id')));
    }

    /**
     * A pair whose queued recomputation is already running is queued again, since that run may have read it before
     * this change; while the queued one still waits, once is enough.
     *
     * @return void
     */
    public function test_a_running_recomputation_does_not_stand_for_a_later_one(): void {
        global $DB;
        [, $competency] = $this->competency();
        $competencyid = (int) $competency->get('id');
        $queued = fn(): int => count(\core\task\manager::get_adhoc_tasks(recompute_scope::class));
        $ask = fn() => held_lock_factory::while_held(
            [(int) $this->worker->id],
            fn() => status_repository::recompute_or_queue((int) $this->worker->id, $competencyid)
        );
        $ask();
        $ask();
        $this->assertSame(1, $queued());
        $DB->set_field('task_adhoc', 'timestarted', time(), ['classname' => '\\' . recompute_scope::class]);
        $ask();
        $this->assertSame(2, $queued());
    }
}
