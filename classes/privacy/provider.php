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

namespace local_evidencehub\privacy;

use core_privacy\local\metadata\collection;
use core_privacy\local\request\approved_contextlist;
use core_privacy\local\request\approved_userlist;
use core_privacy\local\request\contextlist;
use core_privacy\local\request\transform;
use core_privacy\local\request\userlist;
use core_privacy\local\request\writer;
use core_reportbuilder\local\models\report;
use core_reportbuilder\local\models\user_filter;
use local_evidencehub\local\audit;
use local_evidencehub\local\dossier_export;
use local_evidencehub\local\export;
use local_evidencehub\local\hub_access;
use local_evidencehub\local\meta;
use local_evidencehub\local\plaintext;
use local_evidencehub\local\reportpersistents;
use local_evidencehub\local\reportpreference;
use local_evidencehub\local\status;

/**
 * Privacy provider.
 *
 * Every row belongs to one worker and lives in that worker's user context, as core_competency's
 * user evidence does: the details of the worker's evidence, the materialised validity, the audit
 * trail of the details and the dossiers issued about the worker. A dossier export request lives
 * in the requester's user context, with the ZIP prepared for it (file area export, itemid the export).
 *
 * The user's settings of the hub's pairs report (columns, widths, the suspended accounts choice, the last template
 * per hub context) are a user preference, exported with the others. Their stored filter values of that report are
 * rows core writes (reportbuilder_user_filter) for a persistent of the plugin's system report, whatever component
 * it was created under ({@see reportpersistents::is_plugins()}): core's own provider covers custom reports only, so
 * these are this plugin's to find, export and delete, in the reader's own user context.
 *
 * Core's cleanup removes the user context of a deleted account within the hour, usually before anybody approves the
 * deletion request, while the trail and the dossiers stay on purpose. Those rows are then found, exported and deleted
 * in the system context ({@see self::OWNED}), or no request could ever reach them.
 *
 * Other users appear as actors (who verified, who acted in the trail, who issued a dossier). They
 * find those rows in their own export, but deleting an actor's data leaves the worker's rows
 * alone, as {@see \core_competency\privacy\provider::delete_data_for_user()} does for its
 * usermodified columns: the data is the worker's.
 *
 * @package    local_evidencehub
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class provider implements
    \core_privacy\local\metadata\provider,
    \core_privacy\local\request\core_userlist_provider,
    \core_privacy\local\request\plugin\provider,
    \core_privacy\local\request\user_preference_provider {
    /**
     * Describe the stored personal data.
     *
     * @param collection $collection The metadata collection.
     * @return collection The updated collection.
     */
    #[\Override]
    public static function get_metadata(collection $collection): collection {
        $collection->add_subsystem_link('core_competency', [], 'privacy:metadata:core_competency');
        $collection->add_subsystem_link('core_files', [], 'privacy:metadata:core_files');
        $collection->add_subsystem_link('core_message', [], 'privacy:metadata:core_message');

        $collection->add_database_table('local_evidencehub_meta', [
            'userevidenceid' => 'privacy:metadata:local_evidencehub_meta:userevidenceid',
            'userid' => 'privacy:metadata:local_evidencehub_meta:userid',
            'typeid' => 'privacy:metadata:local_evidencehub_meta:typeid',
            'issuedate' => 'privacy:metadata:local_evidencehub_meta:issuedate',
            'expirydate' => 'privacy:metadata:local_evidencehub_meta:expirydate',
            'noexpiry' => 'privacy:metadata:local_evidencehub_meta:noexpiry',
            'issuer' => 'privacy:metadata:local_evidencehub_meta:issuer',
            'authcode' => 'privacy:metadata:local_evidencehub_meta:authcode',
            'hours' => 'privacy:metadata:local_evidencehub_meta:hours',
            'verifystatus' => 'privacy:metadata:local_evidencehub_meta:verifystatus',
            'verifiedby' => 'privacy:metadata:local_evidencehub_meta:verifiedby',
            'timeverified' => 'privacy:metadata:local_evidencehub_meta:timeverified',
            'verifynote' => 'privacy:metadata:local_evidencehub_meta:verifynote',
            'timecreated' => 'privacy:metadata:timecreated',
            'timemodified' => 'privacy:metadata:timemodified',
        ], 'privacy:metadata:local_evidencehub_meta');

        $collection->add_database_table('local_evidencehub_status', [
            'userid' => 'privacy:metadata:local_evidencehub_status:userid',
            'competencyid' => 'privacy:metadata:local_evidencehub_status:competencyid',
            'status' => 'privacy:metadata:local_evidencehub_status:status',
            'metaid' => 'privacy:metadata:local_evidencehub_status:metaid',
            'effectiveexpiry' => 'privacy:metadata:local_evidencehub_status:effectiveexpiry',
            'evidencecount' => 'privacy:metadata:local_evidencehub_status:evidencecount',
            'issensitive' => 'privacy:metadata:local_evidencehub_status:issensitive',
            'nexttransition' => 'privacy:metadata:local_evidencehub_status:nexttransition',
            'timechanged' => 'privacy:metadata:local_evidencehub_status:timechanged',
            'timemodified' => 'privacy:metadata:timemodified',
        ], 'privacy:metadata:local_evidencehub_status');

        $collection->add_database_table('local_evidencehub_audit', [
            'metaid' => 'privacy:metadata:local_evidencehub_audit:metaid',
            'userevidenceid' => 'privacy:metadata:local_evidencehub_audit:userevidenceid',
            'relateduserid' => 'privacy:metadata:local_evidencehub_audit:relateduserid',
            'userid' => 'privacy:metadata:local_evidencehub_audit:userid',
            'action' => 'privacy:metadata:local_evidencehub_audit:action',
            'note' => 'privacy:metadata:local_evidencehub_audit:note',
            'timecreated' => 'privacy:metadata:timecreated',
        ], 'privacy:metadata:local_evidencehub_audit');

        $collection->add_database_table('local_evidencehub_dossier', [
            'code' => 'privacy:metadata:local_evidencehub_dossier:code',
            'userid' => 'privacy:metadata:local_evidencehub_dossier:userid',
            'templateid' => 'privacy:metadata:local_evidencehub_dossier:templateid',
            'exportid' => 'privacy:metadata:local_evidencehub_dossier:exportid',
            'createdby' => 'privacy:metadata:local_evidencehub_dossier:createdby',
            'snapshot' => 'privacy:metadata:local_evidencehub_dossier:snapshot',
            'pdfhash' => 'privacy:metadata:local_evidencehub_dossier:pdfhash',
            'revoked' => 'privacy:metadata:local_evidencehub_dossier:revoked',
            'timerevoked' => 'privacy:metadata:local_evidencehub_dossier:timerevoked',
            'timecreated' => 'privacy:metadata:timecreated',
        ], 'privacy:metadata:local_evidencehub_dossier');

        $collection->add_database_table('local_evidencehub_export', [
            'requestedby' => 'privacy:metadata:local_evidencehub_export:requestedby',
            'templateid' => 'privacy:metadata:local_evidencehub_export:templateid',
            'contextid' => 'privacy:metadata:local_evidencehub_export:contextid',
            'subjectcount' => 'privacy:metadata:local_evidencehub_export:subjectcount',
            'status' => 'privacy:metadata:local_evidencehub_export:status',
            'timecreated' => 'privacy:metadata:timecreated',
            'timecompleted' => 'privacy:metadata:local_evidencehub_export:timecompleted',
            'timeexpires' => 'privacy:metadata:local_evidencehub_export:timeexpires',
            'hassensitive' => 'privacy:metadata:local_evidencehub_export:hassensitive',
            'hassensitivefiles' => 'privacy:metadata:local_evidencehub_export:hassensitivefiles',
        ], 'privacy:metadata:local_evidencehub_export');

        // The reader's stored filter values of the plugin's system reports: core writes them, under the plugin's report.
        $collection->add_database_table(user_filter::TABLE, [
            'reportid' => 'privacy:metadata:reportbuilder_user_filter:reportid',
            'filterdata' => 'privacy:metadata:reportbuilder_user_filter:filterdata',
            'usercreated' => 'privacy:metadata:reportbuilder_user_filter:usercreated',
            'usermodified' => 'privacy:metadata:reportbuilder_user_filter:usermodified',
            'timecreated' => 'privacy:metadata:timecreated',
            'timemodified' => 'privacy:metadata:timemodified',
        ], 'privacy:metadata:reportbuilder_user_filter');

        $collection->add_user_preference(reportpreference::NAME, 'privacy:metadata:preference:report');

        return $collection;
    }

    /** @var array The tables whose rows belong to one user => the column naming them. */
    private const array OWNED = [
        'local_evidencehub_meta' => 'userid',
        'local_evidencehub_status' => 'userid',
        'local_evidencehub_audit' => 'relateduserid',
        'local_evidencehub_dossier' => 'userid',
        'local_evidencehub_export' => 'requestedby',
    ];

    /** @var array The tables whose rows also name who acted on them => the column naming the actor. */
    private const array ACTED = [
        'local_evidencehub_meta' => 'verifiedby',
        'local_evidencehub_audit' => 'userid',
        'local_evidencehub_dossier' => 'createdby',
    ];

    /**
     * The condition that a user has no user context any more.
     *
     * @param string $userid The SQL of the user's id.
     * @return string The condition; CONTEXT_USER is written in, so it holds no placeholder.
     */
    private static function without_context(string $userid): string {
        return "NOT EXISTS (SELECT 1 FROM {context} gone
                             WHERE gone.contextlevel = " . CONTEXT_USER . " AND gone.instanceid = $userid)";
    }

    /**
     * Whose rows a context holds: its own user in a user context, and in the system context a user who has none left.
     *
     * @param \context $context The context.
     * @param int $userid The user asked about.
     * @return int|null The user whose rows they are, or null for a context that holds none.
     */
    private static function subject_of(\context $context, int $userid): ?int {
        return match ((int) $context->contextlevel) {
            CONTEXT_USER => (int) $context->instanceid,
            CONTEXT_SYSTEM => \context_user::instance($userid, IGNORE_MISSING) ? null : $userid,
            default => null,
        };
    }

    /**
     * The condition of the rows of a table a user's export shows in a context: in a user context every row about its
     * user to that user, and to anybody else the rows they acted on; in the system context the rows about a worker
     * who has no context left, to that worker and to whoever acted on them.
     *
     * @param \context $context A user context, or the system.
     * @param int $userid The user whose data is exported.
     * @param string $subject The column naming the worker, with its table's alias.
     * @param string $actor The column naming the actor, with its table's alias.
     * @return array [the condition, its parameters].
     */
    private static function shown_rows(\context $context, int $userid, string $subject, string $actor): array {
        if ($context->contextlevel == CONTEXT_SYSTEM) {
            return [
                "($subject = :subject OR $actor = :actor) AND " . self::without_context($subject),
                ['subject' => $userid, 'actor' => $userid],
            ];
        }
        $where = "$subject = :subject";
        $params = ['subject' => (int) $context->instanceid];
        if ($params['subject'] !== $userid) {
            $where .= " AND $actor = :actor";
            $params['actor'] = $userid;
        }
        return [$where, $params];
    }

    /**
     * The contexts holding the user's data, as the worker or as an actor: user contexts, and the system for the rows
     * about a worker whose own context is gone.
     *
     * {@see self::get_users_in_context()} lists for the system the workers alone, never the actors: whoever it lists
     * there is deleted with the context, and an actor's own rows would go with the ones they acted on.
     *
     * @param int $userid The user.
     * @return contextlist
     */
    #[\Override]
    public static function get_contexts_for_userid(int $userid): contextlist {
        $contextlist = new contextlist();
        $level = CONTEXT_USER;

        $contextlist->add_from_sql("
            SELECT ctx.id
              FROM {local_evidencehub_meta} m
              JOIN {context} ctx ON ctx.instanceid = m.userid AND ctx.contextlevel = :level
             WHERE m.userid = :userid OR m.verifiedby = :verifiedby
        ", ['level' => $level, 'userid' => $userid, 'verifiedby' => $userid]);

        $contextlist->add_from_sql("
            SELECT ctx.id
              FROM {local_evidencehub_status} s
              JOIN {context} ctx ON ctx.instanceid = s.userid AND ctx.contextlevel = :level
             WHERE s.userid = :userid
        ", ['level' => $level, 'userid' => $userid]);

        $contextlist->add_from_sql("
            SELECT ctx.id
              FROM {local_evidencehub_audit} a
              JOIN {context} ctx ON ctx.instanceid = a.relateduserid AND ctx.contextlevel = :level
             WHERE a.relateduserid = :relateduserid OR a.userid = :userid
        ", ['level' => $level, 'relateduserid' => $userid, 'userid' => $userid]);

        $contextlist->add_from_sql("
            SELECT ctx.id
              FROM {local_evidencehub_dossier} d
              JOIN {context} ctx ON ctx.instanceid = d.userid AND ctx.contextlevel = :level
             WHERE d.userid = :userid OR d.createdby = :createdby
        ", ['level' => $level, 'userid' => $userid, 'createdby' => $userid]);

        $contextlist->add_from_sql("
            SELECT ctx.id
              FROM {local_evidencehub_export} e
              JOIN {context} ctx ON ctx.instanceid = e.requestedby AND ctx.contextlevel = :level
             WHERE e.requestedby = :userid
        ", ['level' => $level, 'userid' => $userid]);

        foreach (self::OWNED as $table => $column) {
            foreach (array_filter([$column, self::ACTED[$table] ?? null]) as $named) {
                $contextlist->add_from_sql("
                    SELECT ctx.id
                      FROM {context} ctx
                     WHERE ctx.contextlevel = :level
                           AND EXISTS (SELECT 1 FROM {{$table}} o WHERE o.$named = :userid AND "
                    . self::without_context("o.$column") . ")
                ", ['level' => CONTEXT_SYSTEM, 'userid' => $userid]);
            }
        }

        [$isplugins, $reportparams] = reportpersistents::is_plugins('r');
        $contextlist->add_from_sql("
            SELECT ctx.id
              FROM {" . user_filter::TABLE . "} f
              JOIN {" . report::TABLE . "} r ON r.id = f.reportid AND {$isplugins}
              JOIN {context} ctx ON ctx.instanceid = f.usercreated AND ctx.contextlevel = :level
             WHERE f.usercreated = :userid
        ", $reportparams + ['level' => $level, 'userid' => $userid]);

        return $contextlist;
    }

    /**
     * The users with data in a user context: the worker and every actor on the worker's rows. In the system context,
     * the users whose own context is gone.
     *
     * @param userlist $userlist The list to fill.
     * @return void
     */
    #[\Override]
    public static function get_users_in_context(userlist $userlist): void {
        $context = $userlist->get_context();
        if ($context->contextlevel == CONTEXT_SYSTEM) {
            foreach (self::OWNED as $table => $column) {
                $userlist->add_from_sql(
                    $column,
                    "SELECT o.$column FROM {{$table}} o WHERE " . self::without_context("o.$column"),
                    []
                );
            }
            return;
        }
        if ($context->contextlevel != CONTEXT_USER) {
            return;
        }
        $params = ['subject' => $context->instanceid];

        $userlist->add_from_sql('userid', 'SELECT userid FROM {local_evidencehub_meta} WHERE userid = :subject', $params);
        $userlist->add_from_sql('verifiedby', 'SELECT verifiedby FROM {local_evidencehub_meta} WHERE userid = :subject', $params);
        $userlist->add_from_sql('userid', 'SELECT userid FROM {local_evidencehub_status} WHERE userid = :subject', $params);
        $userlist->add_from_sql(
            'relateduserid',
            'SELECT relateduserid FROM {local_evidencehub_audit} WHERE relateduserid = :subject',
            $params
        );
        $userlist->add_from_sql('userid', 'SELECT userid FROM {local_evidencehub_audit} WHERE relateduserid = :subject', $params);
        $userlist->add_from_sql('userid', 'SELECT userid FROM {local_evidencehub_dossier} WHERE userid = :subject', $params);
        $userlist->add_from_sql('createdby', 'SELECT createdby FROM {local_evidencehub_dossier} WHERE userid = :subject', $params);
        $userlist->add_from_sql(
            'requestedby',
            'SELECT requestedby FROM {local_evidencehub_export} WHERE requestedby = :subject',
            $params
        );
        [$isplugins, $reportparams] = reportpersistents::is_plugins('r');
        $userlist->add_from_sql(
            'usercreated',
            'SELECT f.usercreated
               FROM {' . user_filter::TABLE . '} f
               JOIN {' . report::TABLE . "} r ON r.id = f.reportid AND {$isplugins}
              WHERE f.usercreated = :subject",
            $params + $reportparams
        );
    }

    /**
     * Export the user's data: everything about them in their own context, in another worker's context the rows they
     * acted on, and in the system context both for the workers who have no context left ({@see self::shown_rows()}).
     *
     * @param approved_contextlist $contextlist The approved contexts.
     * @return void
     */
    #[\Override]
    public static function export_user_data(approved_contextlist $contextlist): void {
        $userid = (int) $contextlist->get_user()->id;
        foreach ($contextlist->get_contexts() as $context) {
            if (!in_array((int) $context->contextlevel, [CONTEXT_USER, CONTEXT_SYSTEM], true)) {
                continue;
            }
            static::export_details($context, $userid);
            static::export_trail($context, $userid);
            static::export_dossiers($context, $userid);
            if (self::subject_of($context, $userid) === $userid) {
                static::export_statuses($context, $userid);
                static::export_requests($context, $userid);
                static::export_report_filters($context, $userid);
            }
        }
    }

    /**
     * Export the user's settings of the pairs report, as stored: JSON.
     *
     * @param int $userid The user.
     * @return void
     */
    #[\Override]
    public static function export_user_preferences(int $userid): void {
        $value = get_user_preferences(reportpreference::NAME, null, $userid);
        if ($value !== null) {
            writer::export_user_preference(
                'local_evidencehub',
                reportpreference::NAME,
                $value,
                get_string('privacy:metadata:preference:report', 'local_evidencehub')
            );
        }
    }

    /**
     * Delete everything stored in a user context, or in the system context everything of the users who have none left.
     *
     * @param \context $context The context.
     * @return void
     */
    #[\Override]
    public static function delete_data_for_all_users_in_context(\context $context): void {
        if ($context->contextlevel == CONTEXT_USER) {
            static::delete_worker((int) $context->instanceid);
        } else if ($context->contextlevel == CONTEXT_SYSTEM) {
            $userlist = new userlist($context, 'local_evidencehub');
            static::get_users_in_context($userlist);
            foreach ($userlist->get_userids() as $userid) {
                static::delete_worker((int) $userid);
            }
        }
    }

    /**
     * Delete the user's data in the approved contexts.
     *
     * Only the user's own context is cleared, or their rows in the system once it is gone; their actor columns
     * in other workers' rows stay, the way core_competency treats usermodified.
     *
     * @param approved_contextlist $contextlist The approved contexts.
     * @return void
     */
    #[\Override]
    public static function delete_data_for_user(approved_contextlist $contextlist): void {
        $userid = (int) $contextlist->get_user()->id;
        foreach ($contextlist->get_contexts() as $context) {
            if (self::subject_of($context, $userid) === $userid) {
                static::delete_worker($userid);
            }
        }
    }

    /**
     * Delete the data of several users in one context.
     *
     * Only the context's own user is cleared, as in {@see self::delete_data_for_user()}; in the system context, the
     * users listed who have no context left.
     *
     * @param approved_userlist $userlist The approved users and their context.
     * @return void
     */
    #[\Override]
    public static function delete_data_for_users(approved_userlist $userlist): void {
        $context = $userlist->get_context();
        foreach ($userlist->get_userids() as $userid) {
            if (self::subject_of($context, (int) $userid) === (int) $userid) {
                static::delete_worker((int) $userid);
            }
        }
    }

    /**
     * Delete one user's stored filter values of the plugin's reports, in core's table.
     *
     * The door of the privacy requests and of the account's deletion (after which the user context the finder of the
     * filters reads is gone); the cut is {@see reportpersistents::is_plugins()}.
     *
     * @param int $userid The reader.
     * @return void
     */
    public static function delete_stored_filters(int $userid): void {
        reportpersistents::delete_user_filters($userid);
    }

    /**
     * Delete every row about one worker, the worker's own export requests and their ZIPs, and their stored filter
     * values of the plugin's reports; other requesters' prepared ZIPs holding a dossier about the worker are retired.
     *
     * Those ZIPs are retired before the worker's dossier rows go: the download checks the requester's reading of
     * every worker its dossier rows name ({@see dossier_export::servable_file()}), and without the rows the ZIP
     * would still be served with the deleted worker's dossier in it.
     *
     * @param int $userid The worker.
     * @return void
     */
    protected static function delete_worker(int $userid): void {
        global $DB;
        self::delete_stored_filters($userid);
        $DB->delete_records('local_evidencehub_audit', ['relateduserid' => $userid]);
        $DB->delete_records('local_evidencehub_meta', ['userid' => $userid]);
        $DB->delete_records('local_evidencehub_status', ['userid' => $userid]);
        $exportids = $DB->get_fieldset_select(
            'local_evidencehub_dossier',
            'DISTINCT exportid',
            'userid = :userid AND exportid IS NOT NULL',
            ['userid' => $userid]
        );
        dossier_export::retire(array_map('intval', $exportids));
        $DB->delete_records('local_evidencehub_dossier', ['userid' => $userid]);
        // The dossiers of an export are about other workers and outlive the request's row.
        $DB->set_field_select(
            'local_evidencehub_dossier',
            'exportid',
            null,
            'exportid IN (SELECT id FROM {local_evidencehub_export} WHERE requestedby = :userid)',
            ['userid' => $userid]
        );
        $DB->delete_records('local_evidencehub_export', ['requestedby' => $userid]);
        $context = \context_user::instance($userid, IGNORE_MISSING);
        if ($context) {
            get_file_storage()->delete_area_files($context->id, 'local_evidencehub', dossier_export::FILEAREA);
        }
    }

    /**
     * The details of a worker's evidence: all of them for the worker, those verified by the user
     * otherwise.
     *
     * @param \context $context The worker's user context, or the system ({@see self::shown_rows()}).
     * @param int $userid The user whose data is exported.
     * @return void
     */
    protected static function export_details(\context $context, int $userid): void {
        global $DB;
        [$where, $params] = self::shown_rows($context, $userid, 'm.userid', 'm.verifiedby');
        $records = $DB->get_records_sql("
            SELECT m.*, ue.name AS evidencename, t.name AS typename
              FROM {local_evidencehub_meta} m
              JOIN {local_evidencehub_type} t ON t.id = m.typeid
         LEFT JOIN {competency_userevidence} ue ON ue.id = m.userevidenceid
             WHERE $where
          ORDER BY m.id
        ", $params);
        foreach ($records as $record) {
            $name = format_string($record->evidencename ?? '', true, ['context' => $context]);
            writer::with_context($context)->export_data(static::path(
                get_string('privacy:path:details', 'local_evidencehub'),
                $name . ' (' . $record->userevidenceid . ')'
            ), (object) [
                'type' => format_string($record->typename, true, ['context' => \context_system::instance()]),
                'issuedate' => meta::iso_date((int) $record->issuedate),
                'expirydate' => meta::iso_date($record->expirydate === null ? null : (int) $record->expirydate),
                'noexpiry' => transform::yesno($record->noexpiry),
                'issuer' => $record->issuer,
                'authcode' => $record->authcode,
                'hours' => $record->hours,
                'verifystatus' => meta::verify_label((int) $record->verifystatus),
                'verifiedbyyou' => transform::yesno((int) $record->verifiedby === $userid),
                'timeverified' => $record->timeverified ? transform::datetime($record->timeverified) : null,
                'verifynote' => $record->verifynote,
                'timecreated' => transform::datetime($record->timecreated),
                'timemodified' => transform::datetime($record->timemodified),
            ]);
        }
    }

    /**
     * The audit trail of a worker's evidence: all of it for the worker, the user's own actions
     * otherwise.
     *
     * @param \context $context The worker's user context, or the system ({@see self::shown_rows()}).
     * @param int $userid The user whose data is exported.
     * @return void
     */
    protected static function export_trail(\context $context, int $userid): void {
        global $DB;
        [$where, $params] = self::shown_rows($context, $userid, 'a.relateduserid', 'a.userid');
        $sql = "SELECT a.* FROM {local_evidencehub_audit} a WHERE $where ORDER BY a.timecreated, a.id";
        $entries = [];
        foreach ($DB->get_records_sql($sql, $params) as $record) {
            $entries[] = (object) [
                'userevidenceid' => $record->userevidenceid,
                'action' => audit::label($record->action),
                'byyou' => transform::yesno((int) $record->userid === $userid),
                'note' => $record->note,
                'timecreated' => transform::datetime($record->timecreated),
            ];
        }
        if ($entries) {
            writer::with_context($context)->export_data(
                static::path(get_string('privacy:path:trail', 'local_evidencehub')),
                (object) ['entries' => $entries]
            );
        }
    }

    /**
     * The dossiers issued about a worker: all of them for the worker, those the user issued
     * otherwise.
     *
     * @param \context $context The worker's user context, or the system ({@see self::shown_rows()}).
     * @param int $userid The user whose data is exported.
     * @return void
     */
    protected static function export_dossiers(\context $context, int $userid): void {
        global $DB;
        [$where, $params] = self::shown_rows($context, $userid, 'd.userid', 'd.createdby');
        $records = $DB->get_records_sql("
            SELECT d.*, t.shortname AS templatename
              FROM {local_evidencehub_dossier} d
         LEFT JOIN {competency_template} t ON t.id = d.templateid
             WHERE $where
          ORDER BY d.timecreated, d.id
        ", $params);
        foreach ($records as $record) {
            writer::with_context($context)->export_data(static::path(
                get_string('privacy:path:dossiers', 'local_evidencehub'),
                $record->code
            ), (object) [
                'code' => $record->code,
                'template' => format_string($record->templatename ?? '', true, ['context' => \context_system::instance()]),
                'createdbyyou' => transform::yesno((int) $record->createdby === $userid),
                'snapshot' => json_decode($record->snapshot),
                'pdfhash' => $record->pdfhash,
                'revoked' => transform::yesno($record->revoked),
                'timerevoked' => $record->timerevoked ? transform::datetime($record->timerevoked) : null,
                'timecreated' => transform::datetime($record->timecreated),
            ]);
        }
    }

    /**
     * The validity of each of the worker's competencies.
     *
     * @param \context $context The worker's user context.
     * @param int $userid The worker.
     * @return void
     */
    protected static function export_statuses(\context $context, int $userid): void {
        global $DB;
        $records = $DB->get_records_sql("
            SELECT s.*, c.shortname AS competencyname
              FROM {local_evidencehub_status} s
         LEFT JOIN {competency} c ON c.id = s.competencyid
             WHERE s.userid = :userid
          ORDER BY s.competencyid
        ", ['userid' => $userid]);
        $entries = [];
        foreach ($records as $record) {
            $entries[] = (object) [
                'competency' => format_string($record->competencyname ?? '', true, ['context' => \context_system::instance()]),
                'status' => status::label((int) $record->status),
                'effectiveexpiry' => meta::iso_date($record->effectiveexpiry === null ? null : (int) $record->effectiveexpiry),
                'evidencecount' => (int) $record->evidencecount,
                'timechanged' => transform::datetime($record->timechanged),
            ];
        }
        if ($entries) {
            writer::with_context($context)->export_data(
                static::path(get_string('privacy:path:statuses', 'local_evidencehub')),
                (object) ['competencies' => $entries]
            );
        }
    }

    /**
     * The dossier export requests the user made, their metadata only.
     *
     * Never the ZIP kept for a request: it holds other workers' dossiers, which its download serves only while the
     * requester still reads every one of them ({@see dossier_export::servable_file()}).
     *
     * @param \context $context The user's own context.
     * @param int $userid The user.
     * @return void
     */
    protected static function export_requests(\context $context, int $userid): void {
        global $DB;
        $entries = [];
        $path = static::path(get_string('privacy:path:requests', 'local_evidencehub'));
        foreach ($DB->get_records('local_evidencehub_export', ['requestedby' => $userid], 'timecreated, id') as $record) {
            $entries[] = (object) [
                'templateid' => (int) $record->templateid,
                'subjectcount' => (int) $record->subjectcount,
                'status' => export::label((int) $record->status),
                'timecreated' => transform::datetime($record->timecreated),
                'timeexpires' => $record->timeexpires ? transform::datetime($record->timeexpires) : null,
            ];
        }
        if ($entries) {
            writer::with_context($context)->export_data($path, (object) ['requests' => $entries]);
        }
    }

    /**
     * The user's stored filter values of the plugin's reports, each with the template and the hub context it is of.
     *
     * @param \context $context The user's own context.
     * @param int $userid The user.
     * @return void
     */
    protected static function export_report_filters(\context $context, int $userid): void {
        global $DB;
        [$isplugins, $reportparams] = reportpersistents::is_plugins('r');
        $records = $DB->get_records_sql("
            SELECT f.id, f.filterdata, f.timecreated, f.timemodified, r.contextid,
                   t.shortname AS templatename, t.contextid AS templatecontextid
              FROM {" . user_filter::TABLE . "} f
              JOIN {" . report::TABLE . "} r ON r.id = f.reportid AND {$isplugins}
         LEFT JOIN {competency_template} t ON t.id = r.itemid
             WHERE f.usercreated = :userid
          ORDER BY f.id
        ", $reportparams + ['userid' => $userid]);
        $entries = [];
        foreach ($records as $record) {
            [$templatename, $contextname] = static::report_names($record, $userid);
            $entries[] = (object) [
                'template' => $templatename,
                'context' => $contextname,
                'filters' => json_decode((string) $record->filterdata),
                'timecreated' => transform::datetime($record->timecreated),
                'timemodified' => transform::datetime($record->timemodified),
            ];
        }
        if ($entries) {
            writer::with_context($context)->export_data(
                static::path(get_string('privacy:path:reportfilters', 'local_evidencehub')),
                (object) ['filters' => $entries]
            );
        }
    }

    /**
     * The template and the hub context a stored-filters entry is exported under, each empty unless the subject may
     * see it.
     *
     * A persistent's context and item are whatever a client named to core's services, which create it before the
     * report's can_view() and then store filter values on a system report without asking it again. So they are named
     * only where the subject may open the hub and read the template, as the hub's own page required when it built its
     * report: never another user's context, nor a category or a template the subject cannot see. Judged for the
     * subject, never for the user the export runs as.
     *
     * @param \stdClass $record The entry's contextid, templatename and templatecontextid.
     * @param int $userid The subject.
     * @return array [the template's name, the hub context's name].
     */
    protected static function report_names(\stdClass $record, int $userid): array {
        $hubcontext = \context::instance_by_id((int) $record->contextid, IGNORE_MISSING);
        if (!$hubcontext || !hub_access::opens_in($hubcontext)) {
            return ['', ''];
        }
        if (!has_capability('local/evidencehub:view', $hubcontext, $userid)) {
            return ['', ''];
        }
        $contextname = plaintext::from_formatted($hubcontext->get_context_name(false, false, false));
        $templatecontext = $record->templatecontextid === null
            ? false
            : \context::instance_by_id((int) $record->templatecontextid, IGNORE_MISSING);
        if (!$templatecontext || !static::is_at_or_below($templatecontext, $hubcontext)) {
            return ['', $contextname];
        }
        $reads = ['moodle/competency:templateview', 'moodle/competency:templatemanage'];
        if (!has_any_capability($reads, $templatecontext, $userid)) {
            return ['', $contextname];
        }
        return [format_string($record->templatename, true, ['context' => $templatecontext]), $contextname];
    }

    /**
     * Whether a context is another one or lies below it, as the hub offers a category the templates of its subtree.
     *
     * @param \context $context The context asked about.
     * @param \context $ancestor The context it must be, or be below.
     * @return bool
     */
    protected static function is_at_or_below(\context $context, \context $ancestor): bool {
        return (int) $context->id === (int) $ancestor->id || str_starts_with($context->path, $ancestor->path . '/');
    }

    /**
     * The export path under the plugin's own folder.
     *
     * @param string ...$parts The folders below the plugin's.
     * @return array
     */
    protected static function path(string ...$parts): array {
        return array_merge([get_string('pluginname', 'local_evidencehub')], $parts);
    }
}
