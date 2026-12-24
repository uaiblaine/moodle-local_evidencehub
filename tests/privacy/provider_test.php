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
 * Tests for the privacy provider.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace local_evidencehub\privacy;

use core_privacy\local\request\approved_contextlist;
use core_privacy\local\request\approved_userlist;
use core_privacy\local\request\userlist;
use core_privacy\local\request\writer;
use core_reportbuilder\local\helpers\user_filter_manager;
use core_reportbuilder\local\models\report;
use core_reportbuilder\local\models\user_filter;
use core_reportbuilder\local\systemreports\reports_list;
use core_reportbuilder\manager;
use local_evidencehub\local\audit;
use local_evidencehub\local\dossier_export;
use local_evidencehub\local\export;
use local_evidencehub\local\meta;
use local_evidencehub\local\reportpreference;
use local_evidencehub\reportbuilder\local\systemreports\hub_pairs;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;

/**
 * Two workers, one verifier who acted on both, one requester who issued a dossier about each.
 *
 * Every deletion test counts the other worker's rows as the control: a provider that deleted
 * everything would pass a test that only looked at the subject.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(provider::class)]
final class provider_test extends \core_privacy\tests\provider_testcase {
    /** @var array The users and rows of the scenario, filled by setUp(). */
    private array $w = [];

    #[\Override]
    protected function setUp(): void {
        parent::setUp();
        $this->resetAfterTest();
        $dg = $this->getDataGenerator();
        $gen = $dg->get_plugin_generator('local_evidencehub');
        $cgen = $dg->get_plugin_generator('core_competency');

        $w = [];
        foreach (['a', 'b', 'verifier', 'requester', 'other'] as $name) {
            $w[$name] = $dg->create_user();
        }
        $framework = $cgen->create_framework();
        $w['competency'] = $cgen->create_competency(['competencyframeworkid' => $framework->get('id')]);
        $w['template'] = $cgen->create_template();
        $templateid = (int) $w['template']->get('id');
        $competencyid = (int) $w['competency']->get('id');

        $verified = ['verifystatus' => meta::VERIFY_VERIFIED, 'verifiedby' => $w['verifier']->id, 'timeverified' => time()];
        $w['metaa'] = $gen->create_meta(['userid' => $w['a']->id] + $verified);
        $w['metaa2'] = $gen->create_meta(['userid' => $w['a']->id, 'expirydate' => null, 'noexpiry' => 1]);
        $w['metab'] = $gen->create_meta(['userid' => $w['b']->id] + $verified);
        $gen->create_status(['userid' => $w['a']->id, 'competencyid' => $competencyid, 'effectiveexpiry' => 20280101]);
        $gen->create_status(['userid' => $w['b']->id, 'competencyid' => $competencyid]);
        $gen->create_audit($w['metaa'], (int) $w['a']->id);
        $gen->create_audit($w['metaa'], (int) $w['verifier']->id, audit::ACTION_VERIFIED);
        $gen->create_audit($w['metab'], (int) $w['verifier']->id, audit::ACTION_VERIFIED);
        $w['export'] = $gen->create_export([
            'requestedby' => $w['requester']->id,
            'templateid' => $templateid,
            'subjectcount' => 2,
        ]);
        foreach (['a', 'b'] as $name) {
            $w['dossier' . $name] = $gen->create_dossier([
                'userid' => $w[$name]->id,
                'templateid' => $templateid,
                'exportid' => $w['export']->id,
                'createdby' => $w['requester']->id,
            ]);
        }
        $this->w = $w;
    }

    /**
     * The user context of one of the scenario's users.
     *
     * @param string $name A key of the scenario.
     * @return \context_user
     */
    private function ctx(string $name): \context_user {
        return \context_user::instance($this->w[$name]->id);
    }

    /**
     * How many rows each table holds about a worker.
     *
     * @param string $name A key of the scenario.
     * @return array Table name => count.
     */
    private function rows_about(string $name): array {
        global $DB;
        $userid = $this->w[$name]->id;
        return [
            'meta' => $DB->count_records('local_evidencehub_meta', ['userid' => $userid]),
            'status' => $DB->count_records('local_evidencehub_status', ['userid' => $userid]),
            'audit' => $DB->count_records('local_evidencehub_audit', ['relateduserid' => $userid]),
            'dossier' => $DB->count_records('local_evidencehub_dossier', ['userid' => $userid]),
        ];
    }

    /**
     * Delete an account, and its context as core's hourly context_cleanup_task does.
     *
     * @param string $name A key of the scenario.
     * @return void
     */
    private function remove_account(string $name): void {
        global $DB;
        $userid = $this->w[$name]->id;
        delete_user($this->w[$name]);
        $DB->delete_records('context', ['contextlevel' => CONTEXT_USER, 'instanceid' => $userid]);
        \context_helper::reset_caches();
        $this->assertFalse(\context_user::instance($userid, IGNORE_MISSING), 'Precondition: the context is gone.');
    }

    /**
     * The export path of an evidence's details.
     *
     * @param \stdClass $meta The details row.
     * @return array
     */
    private function details_path(\stdClass $meta): array {
        global $DB;
        $name = $DB->get_field('competency_userevidence', 'name', ['id' => $meta->userevidenceid]);
        return [
            get_string('pluginname', 'local_evidencehub'),
            get_string('privacy:path:details', 'local_evidencehub'),
            $name . ' (' . $meta->userevidenceid . ')',
        ];
    }

    /**
     * A path under the plugin's folder.
     *
     * @param string $key The privacy:path:* string id.
     * @param string ...$more Further folders.
     * @return array
     */
    private function path(string $key, string ...$more): array {
        return array_merge([get_string('pluginname', 'local_evidencehub'), get_string($key, 'local_evidencehub')], $more);
    }

    /**
     * The plugin counts as compliant: it implements the metadata provider and a data provider.
     *
     * Core's own compliance test sweeps every component but is not in the plugin's testsuite,
     * which is all moodle-plugin-ci runs, so the check is repeated here.
     *
     * @return void
     */
    public function test_the_component_is_compliant(): void {
        $this->assertTrue((new \core_privacy\manager())->component_is_compliant('local_evidencehub'));
    }

    /**
     * Every table with a user column is declared with all its columns, and every declared field is a real column.
     *
     * The first check catches a column added without its declaration, the second a renamed column that the
     * metadata still names.
     *
     * @return void
     */
    public function test_the_metadata_names_real_columns_of_every_table_with_user_data(): void {
        global $DB;
        $declared = [];
        $links = [];
        $collection = provider::get_metadata(new \core_privacy\local\metadata\collection('local_evidencehub'));
        foreach ($collection->get_collection() as $item) {
            if ($item instanceof \core_privacy\local\metadata\types\database_table) {
                $declared[] = $item->get_name();
                $columns = $DB->get_columns($item->get_name());
                foreach (array_keys($item->get_privacy_fields()) as $field) {
                    $this->assertArrayHasKey($field, $columns, $item->get_name() . '.' . $field);
                }
                // And the other way: every column but the id is declared, links to other rows included, so
                // an administrator reads the whole row from the metadata.
                foreach (array_keys($columns) as $column) {
                    if ($column !== 'id') {
                        $this->assertArrayHasKey($column, $item->get_privacy_fields(), $item->get_name() . '.' . $column);
                    }
                }
            } else if ($item instanceof \core_privacy\local\metadata\types\subsystem_link) {
                $links[] = $item->get_name();
            }
        }
        sort($declared);
        $this->assertSame([
            'local_evidencehub_audit',
            'local_evidencehub_dossier',
            'local_evidencehub_export',
            'local_evidencehub_meta',
            'local_evidencehub_status',
            'reportbuilder_user_filter',
        ], $declared);
        $this->assertSame(['core_competency', 'core_files', 'core_message'], $links);

        // The two tables left out hold configuration only: no column refers to a user.
        foreach (['local_evidencehub_type', 'local_evidencehub_policy'] as $table) {
            foreach (array_keys($DB->get_columns($table)) as $column) {
                $this->assertDoesNotMatchRegularExpression('/user|by$/', $column, $table . '.' . $column);
            }
        }
    }

    /**
     * Workers find their own context, actors the contexts of the workers they acted on, and an
     * uninvolved user nothing.
     *
     * @return void
     */
    public function test_contexts_for_workers_actors_and_others(): void {
        $ids = fn(string $name): array => array_map(
            'intval',
            $this->get_contexts_for_userid((int) $this->w[$name]->id, 'local_evidencehub')->get_contextids()
        );
        $sorted = function (array $ids): array {
            sort($ids);
            return $ids;
        };
        $this->assertSame([$this->ctx('a')->id], $ids('a'));
        $this->assertSame([$this->ctx('b')->id], $ids('b'));
        $this->assertSame($sorted([$this->ctx('a')->id, $this->ctx('b')->id]), $sorted($ids('verifier')));
        $this->assertSame(
            $sorted([$this->ctx('a')->id, $this->ctx('b')->id, $this->ctx('requester')->id]),
            $sorted($ids('requester'))
        );
        $this->assertSame([], $ids('other'));
    }

    /**
     * A worker's context lists the worker and every actor on the worker's rows.
     *
     * @return void
     */
    public function test_users_in_a_worker_context(): void {
        $userlist = new userlist($this->ctx('a'), 'local_evidencehub');
        provider::get_users_in_context($userlist);
        $userids = array_map('intval', $userlist->get_userids());
        sort($userids);
        $expected = array_map('intval', [$this->w['a']->id, $this->w['verifier']->id, $this->w['requester']->id]);
        sort($expected);
        $this->assertSame($expected, $userids);

        $userlist = new userlist($this->ctx('requester'), 'local_evidencehub');
        provider::get_users_in_context($userlist);
        $this->assertSame([(int) $this->w['requester']->id], array_map('intval', $userlist->get_userids()));

        $userlist = new userlist(\context_system::instance(), 'local_evidencehub');
        provider::get_users_in_context($userlist);
        $this->assertSame([], $userlist->get_userids());
    }

    /**
     * A worker's export carries the details of every evidence, the whole trail, the dossiers and
     * the validity of each competency.
     *
     * @return void
     */
    public function test_a_worker_exports_everything_about_them(): void {
        $this->export_context_data_for_user((int) $this->w['a']->id, $this->ctx('a'), 'local_evidencehub');
        $writer = writer::with_context($this->ctx('a'));

        $details = $writer->get_data($this->details_path($this->w['metaa']));
        $this->assertSame('2026-01-01', $details->issuedate);
        $this->assertSame('2028-01-01', $details->expirydate);
        $this->assertSame(get_string('verify_verified', 'local_evidencehub'), $details->verifystatus);
        $this->assertSame(get_string('no'), $details->verifiedbyyou);
        $undated = $writer->get_data($this->details_path($this->w['metaa2']));
        $this->assertNull($undated->expirydate);
        $this->assertSame(get_string('yes'), $undated->noexpiry);

        $this->assertCount(2, $writer->get_data($this->path('privacy:path:trail'))->entries);
        $statuses = $writer->get_data($this->path('privacy:path:statuses'))->competencies;
        $this->assertCount(1, $statuses);
        $this->assertSame(get_string('status_valid', 'local_evidencehub'), $statuses[0]->status);
        $this->assertSame('2028-01-01', $statuses[0]->effectiveexpiry);
        $dossier = $writer->get_data($this->path('privacy:path:dossiers', $this->w['dossiera']->code));
        $this->assertSame($this->w['dossiera']->code, $dossier->code);
        $this->assertSame(get_string('no'), $dossier->createdbyyou);

        // Worker b's rows stay out of a's export.
        $this->assertFalse(writer::with_context($this->ctx('b'))->has_any_data());
    }

    /**
     * In a worker's context an actor exports only what they did: the details they verified, their
     * own trail entries, the dossiers they issued; never the worker's validity.
     *
     * @return void
     */
    public function test_an_actor_exports_only_their_own_actions(): void {
        $this->export_context_data_for_user((int) $this->w['verifier']->id, $this->ctx('a'), 'local_evidencehub');
        $writer = writer::with_context($this->ctx('a'));
        $this->assertSame(get_string('yes'), $writer->get_data($this->details_path($this->w['metaa']))->verifiedbyyou);
        $this->assertSame([], (array) $writer->get_data($this->details_path($this->w['metaa2'])));
        $entries = $writer->get_data($this->path('privacy:path:trail'))->entries;
        $this->assertCount(1, $entries);
        $this->assertSame(get_string('yes'), $entries[0]->byyou);
        $this->assertSame([], (array) $writer->get_data($this->path('privacy:path:statuses')));
        $this->assertSame([], (array) $writer->get_data($this->path('privacy:path:dossiers', $this->w['dossiera']->code)));

        writer::reset();
        $this->export_context_data_for_user((int) $this->w['requester']->id, $this->ctx('a'), 'local_evidencehub');
        $writer = writer::with_context($this->ctx('a'));
        $dossier = $writer->get_data($this->path('privacy:path:dossiers', $this->w['dossiera']->code));
        $this->assertSame(get_string('yes'), $dossier->createdbyyou);
        $this->assertSame([], (array) $writer->get_data($this->details_path($this->w['metaa'])));
        // The requester's own export requests belong to their context, not to the worker's.
        $this->assertSame([], (array) $writer->get_data($this->path('privacy:path:requests')));

        writer::reset();
        $this->export_context_data_for_user((int) $this->w['requester']->id, $this->ctx('requester'), 'local_evidencehub');
        $requests = writer::with_context($this->ctx('requester'))->get_data($this->path('privacy:path:requests'))->requests;
        $this->assertCount(1, $requests);
        $this->assertSame(2, $requests[0]->subjectcount);
    }

    /**
     * The ZIP prepared for a requester is never exported with their requests, whose metadata is, and it is deleted
     * with their data; another requester's ZIP stays (the control).
     *
     * The ZIP holds other workers' dossiers, which the requester's own export of data may not carry: the download
     * re-checks the requester's reading of every worker, and the export would skip that check.
     *
     * @return void
     */
    public function test_the_prepared_zip_is_deleted_but_never_exported(): void {
        $path = make_request_directory() . '/zip';
        file_put_contents($path, 'zip bytes');
        $file = dossier_export::store($this->w['export'], $path);
        $gen = $this->getDataGenerator()->get_plugin_generator('local_evidencehub');
        $otherexport = $gen->create_export(['requestedby' => $this->w['other']->id, 'templateid' => 1]);
        $otherfile = dossier_export::store($otherexport, $path);

        $this->export_context_data_for_user((int) $this->w['requester']->id, $this->ctx('requester'), 'local_evidencehub');
        $writer = writer::with_context($this->ctx('requester'));
        $requests = $writer->get_data($this->path('privacy:path:requests'))->requests;
        $this->assertCount(1, $requests, 'Control: the request itself is exported.');
        $this->assertSame(get_string('export_done', 'local_evidencehub'), $requests[0]->status);
        $this->assertSame([], $writer->get_files($this->path('privacy:path:requests', (string) $this->w['export']->id)));
        $this->assertSame([], $writer->get_files($this->path('privacy:path:requests')));
        $this->assertTrue(get_file_storage()->file_exists_by_hash($file->get_pathnamehash()), 'Precondition: the ZIP is kept.');

        provider::delete_data_for_user(new approved_contextlist(
            $this->w['requester'],
            'local_evidencehub',
            [$this->ctx('requester')->id]
        ));
        $fs = get_file_storage();
        $this->assertFalse($fs->file_exists_by_hash($file->get_pathnamehash()));
        $this->assertTrue($fs->file_exists_by_hash($otherfile->get_pathnamehash()));
    }

    /**
     * Each delete of a worker's data, entered through the finder's context, deletes the ZIPs other requesters
     * prepared with a dossier about that worker and expires those exports, as the cleanup task does: once the
     * worker's dossier rows are gone, the download could no longer check the requester's reading of them. The same
     * requester's export about the other worker only keeps its ZIP and its state (the control).
     *
     * Changes that must make it fail: a delete that leaves the ZIP, one that leaves the export servable, or one
     * that reads the exports after the dossier rows are gone.
     *
     * @param string $method user, context or users.
     * @return void
     */
    #[DataProvider('deletions')]
    public function test_deleting_a_worker_retires_the_zips_about_them(string $method): void {
        global $DB;
        $gen = $this->getDataGenerator()->get_plugin_generator('local_evidencehub');
        $path = make_request_directory() . '/zip';
        file_put_contents($path, 'zip bytes');
        $zip = dossier_export::store($this->w['export'], $path);
        $onlyb = $gen->create_export(['requestedby' => $this->w['requester']->id, 'templateid' => 1]);
        $gen->create_dossier([
            'userid' => $this->w['b']->id,
            'templateid' => 1,
            'exportid' => $onlyb->id,
            'createdby' => $this->w['requester']->id,
        ]);
        $otherzip = dossier_export::store($onlyb, $path);
        $fs = get_file_storage();
        $this->assertTrue($fs->file_exists_by_hash($zip->get_pathnamehash()), 'Precondition: the ZIP about a is kept.');
        $contextids = provider::get_contexts_for_userid((int) $this->w['a']->id)->get_contextids();
        $this->assertContains((int) $this->ctx('a')->id, array_map('intval', $contextids));
        $context = $this->ctx('a');

        match ($method) {
            'user' => provider::delete_data_for_user(new approved_contextlist($this->w['a'], 'local_evidencehub', $contextids)),
            'context' => provider::delete_data_for_all_users_in_context($context),
            'users' => provider::delete_data_for_users(
                new approved_userlist($context, 'local_evidencehub', [(int) $this->w['a']->id])
            ),
        };

        $this->assertFalse($fs->file_exists_by_hash($zip->get_pathnamehash()));
        $this->assertSame(
            export::STATUS_EXPIRED,
            (int) $DB->get_field('local_evidencehub_export', 'status', ['id' => $this->w['export']->id])
        );
        $this->assertTrue($fs->file_exists_by_hash($otherzip->get_pathnamehash()));
        $this->assertSame(export::STATUS_DONE, (int) $DB->get_field('local_evidencehub_export', 'status', ['id' => $onlyb->id]));
    }

    /**
     * Deleting a worker's data clears every row about them and leaves the other worker's rows and
     * core's evidence (core_competency's provider owns it).
     *
     * @return void
     */
    public function test_deleting_a_worker_clears_their_rows_only(): void {
        global $DB;
        $before = $this->rows_about('b');
        $this->assertSame(['meta' => 2, 'status' => 1, 'audit' => 2, 'dossier' => 1], $this->rows_about('a'));

        provider::delete_data_for_user(new approved_contextlist($this->w['a'], 'local_evidencehub', [$this->ctx('a')->id]));

        $this->assertSame(['meta' => 0, 'status' => 0, 'audit' => 0, 'dossier' => 0], $this->rows_about('a'));
        $this->assertSame($before, $this->rows_about('b'));
        $this->assertTrue($DB->record_exists('competency_userevidence', ['id' => $this->w['metaa']->userevidenceid]));
    }

    /**
     * Deleting an actor's data leaves the workers' rows, actor columns included, as core_competency
     * does for usermodified.
     *
     * @return void
     */
    public function test_deleting_an_actor_leaves_the_workers_rows(): void {
        global $DB;
        // The verifier is a worker too, and their own context is not on the list.
        $this->getDataGenerator()->get_plugin_generator('local_evidencehub')->create_status([
            'userid' => $this->w['verifier']->id,
            'competencyid' => $this->w['competency']->get('id'),
        ]);
        $before = [$this->rows_about('a'), $this->rows_about('b'), $this->rows_about('verifier')];

        provider::delete_data_for_user(new approved_contextlist(
            $this->w['verifier'],
            'local_evidencehub',
            [$this->ctx('a')->id, $this->ctx('b')->id]
        ));

        $this->assertSame($before, [$this->rows_about('a'), $this->rows_about('b'), $this->rows_about('verifier')]);
        $this->assertSame(1, $before[2]['status'], 'Precondition: the verifier holds a row of their own.');
        $this->assertSame(2, $DB->count_records('local_evidencehub_meta', ['verifiedby' => $this->w['verifier']->id]));
    }

    /**
     * Deleting a requester removes their export requests; the dossiers of those exports describe
     * other workers, so they stay and lose only the link.
     *
     * @return void
     */
    public function test_deleting_a_requester_keeps_the_dossiers_of_their_exports(): void {
        global $DB;
        provider::delete_data_for_user(new approved_contextlist(
            $this->w['requester'],
            'local_evidencehub',
            [$this->ctx('requester')->id, $this->ctx('a')->id, $this->ctx('b')->id]
        ));

        $this->assertFalse($DB->record_exists('local_evidencehub_export', ['id' => $this->w['export']->id]));
        foreach (['dossiera', 'dossierb'] as $key) {
            $dossier = $DB->get_record('local_evidencehub_dossier', ['id' => $this->w[$key]->id], '*', MUST_EXIST);
            $this->assertNull($dossier->exportid);
        }
    }

    /**
     * A course context whose instance id equals worker a's user id.
     *
     * Every provider method reads the worker from the context's instance id, so only a context of
     * another level carrying the same number shows whether the level is checked; the system
     * context's instance id is 0 and matches no row.
     *
     * @return \context_course
     */
    private function course_context_numbered_like_a(): \context_course {
        global $DB;
        // A context row, not a course: the PHPUnit reset starts each table's sequence at its own
        // offset, so no course created here is ever numbered like a user.
        $userid = (int) $this->w['a']->id;
        $id = $DB->insert_record('context', ['contextlevel' => CONTEXT_COURSE, 'instanceid' => $userid, 'depth' => 2]);
        $DB->set_field('context', 'path', '/' . SYSCONTEXTID . '/' . $id, ['id' => $id]);
        $context = \context::instance_by_id($id);
        $this->assertInstanceOf(\context_course::class, $context);
        $this->assertSame($userid, (int) $context->instanceid, 'Precondition: a course context numbered like worker a.');
        return $context;
    }

    /**
     * A context of another level never reaches worker a's rows, whatever its instance id.
     *
     * @return void
     */
    public function test_a_context_of_another_level_is_never_read_as_a_worker(): void {
        $course = $this->course_context_numbered_like_a();
        $full = ['meta' => 2, 'status' => 1, 'audit' => 2, 'dossier' => 1];

        $userlist = new userlist($course, 'local_evidencehub');
        provider::get_users_in_context($userlist);
        $this->assertSame([], $userlist->get_userids());

        $this->export_context_data_for_user((int) $this->w['a']->id, $course, 'local_evidencehub');
        $this->assertFalse(writer::with_context($course)->has_any_data());

        provider::delete_data_for_all_users_in_context($course);
        $this->assertSame($full, $this->rows_about('a'));
        provider::delete_data_for_user(new approved_contextlist($this->w['a'], 'local_evidencehub', [$course->id]));
        $this->assertSame($full, $this->rows_about('a'));
        provider::delete_data_for_users(new approved_userlist($course, 'local_evidencehub', [$this->w['a']->id]));
        $this->assertSame($full, $this->rows_about('a'));

        // Control: the same calls on a's own context do reach the rows.
        provider::delete_data_for_all_users_in_context($this->ctx('a'));
        $this->assertSame(['meta' => 0, 'status' => 0, 'audit' => 0, 'dossier' => 0], $this->rows_about('a'));
    }

    /**
     * Deleting a whole user context clears that worker; a system context changes nothing.
     *
     * @return void
     */
    public function test_deleting_all_users_in_a_context(): void {
        $before = $this->rows_about('b');
        provider::delete_data_for_all_users_in_context(\context_system::instance());
        $this->assertSame(['meta' => 2, 'status' => 1, 'audit' => 2, 'dossier' => 1], $this->rows_about('a'));

        provider::delete_data_for_all_users_in_context($this->ctx('a'));
        $this->assertSame(['meta' => 0, 'status' => 0, 'audit' => 0, 'dossier' => 0], $this->rows_about('a'));
        $this->assertSame($before, $this->rows_about('b'));
    }

    /**
     * A user list clears the worker of the context only when the worker is on the list.
     *
     * @return void
     */
    public function test_deleting_users_in_a_context_needs_its_worker_on_the_list(): void {
        $actor = new approved_userlist($this->ctx('a'), 'local_evidencehub', [$this->w['verifier']->id]);
        provider::delete_data_for_users($actor);
        $this->assertSame(['meta' => 2, 'status' => 1, 'audit' => 2, 'dossier' => 1], $this->rows_about('a'));

        $both = new approved_userlist($this->ctx('a'), 'local_evidencehub', [$this->w['verifier']->id, $this->w['a']->id]);
        provider::delete_data_for_users($both);
        $this->assertSame(['meta' => 0, 'status' => 0, 'audit' => 0, 'dossier' => 0], $this->rows_about('a'));
    }

    /**
     * The old list's stored filter is neither declared nor exported any more: the upgrade deletes it (decision 1). The
     * report's preference still is.
     *
     * @return void
     */
    public function test_the_old_hub_filter_preference_is_not_declared(): void {
        $declared = array_map(
            fn($item): string => $item->get_name(),
            provider::get_metadata(new \core_privacy\local\metadata\collection('local_evidencehub'))->get_collection()
        );
        $this->assertNotContains('local_evidencehub_hubfilter', $declared);
        $this->assertContains(reportpreference::NAME, $declared);

        set_user_preference('local_evidencehub_hubfilter', json_encode(['templateid' => 6]), $this->w['a']->id);
        provider::export_user_preferences((int) $this->w['a']->id);
        $this->assertFalse(writer::with_context(\context_system::instance())->has_any_data());
        // The control: the report's preference of the same user is exported.
        set_user_preference(reportpreference::NAME, json_encode(['suspended' => true]), $this->w['a']->id);
        provider::export_user_preferences((int) $this->w['a']->id);
        $exported = writer::with_context(\context_system::instance())->get_user_preferences('local_evidencehub');
        $this->assertSame(json_encode(['suspended' => true]), $exported->{reportpreference::NAME}->value);
    }

    /**
     * A reader whose only data is their stored filters of the hub's pairs report, a reader of the same report who is
     * the control, and the first reader's stored filters of two more reports: another plugin's system report filed
     * under this plugin's component (never this plugin's), and the pairs report built under a component a client
     * named (this plugin's: core's services create it before they ask can_view()), its source spelled as PHP would
     * still resolve it.
     *
     * Built as the administrator: the report's persistent is created by building it once, as the hub does.
     *
     * @return array [the reader, the other reader, this plugin's report id, the other plugin's report id, the id of
     *      the pairs report under the named component].
     */
    private function stored_filters(): array {
        set_config('enabled', 1, 'core_competency');
        $this->setAdminUser();
        $templateid = (int) $this->w['template']->get('id');
        $reader = $this->getDataGenerator()->create_user();
        $this->allow($reader, ['local/evidencehub:view', 'moodle/competency:templateview']);
        $otherreader = $this->getDataGenerator()->create_user();
        $reportid = (int) hub_pairs::for_template(\context_system::instance(), $templateid)->get_report_persistent()->get('id');
        user_filter_manager::set($reportid, ['user:cohort_operator' => 1, 'user:cohort_value' => 3], (int) $reader->id);
        user_filter_manager::set(
            $reportid,
            ['validity:status_operator' => 1, 'validity:status_value' => 5],
            (int) $otherreader->id
        );
        $other = new report(0, (object) [
            'source' => reports_list::class,
            'type' => \core_reportbuilder\local\report\base::TYPE_SYSTEM_REPORT,
            'contextid' => \context_system::instance()->id,
            'component' => 'local_evidencehub',
            'area' => hub_pairs::AREA,
            'itemid' => $templateid,
        ]);
        $other->create();
        user_filter_manager::set((int) $other->get('id'), ['validity:status_value' => 2], (int) $reader->id);
        $named = new report(0, (object) [
            'source' => '\\' . strtoupper(hub_pairs::class),
            'type' => \core_reportbuilder\local\report\base::TYPE_SYSTEM_REPORT,
            'contextid' => \context_system::instance()->id,
            'component' => 'local_other',
            'area' => 'anything',
            'itemid' => $templateid,
        ]);
        $named->create();
        user_filter_manager::set((int) $named->get('id'), ['validity:status_value' => 4], (int) $reader->id);
        manager::reset_caches();
        return [$reader, $otherreader, $reportid, (int) $other->get('id'), (int) $named->get('id')];
    }

    /**
     * Give a user capabilities in the system context, through a role of their own.
     *
     * @param \stdClass $user The user.
     * @param array $capabilities The capabilities to allow.
     * @return void
     */
    private function allow(\stdClass $user, array $capabilities): void {
        $system = \context_system::instance();
        $roleid = $this->getDataGenerator()->create_role();
        foreach ($capabilities as $capability) {
            assign_capability($capability, CAP_ALLOW, $roleid, $system->id, true);
        }
        role_assign($roleid, $user->id, $system->id);
        accesslib_clear_all_caches_for_unit_testing();
    }

    /**
     * The one stored-filters entry of a user's export, after storing a value for them on a report.
     *
     * @param \stdClass $user The subject.
     * @param int $reportid The report the value is stored on.
     * @return \stdClass The entry: template, context, filters and the two times.
     */
    private function exported_entry(\stdClass $user, int $reportid): \stdClass {
        user_filter_manager::set($reportid, ['validity:status_value' => 3], (int) $user->id);
        $context = \context_user::instance($user->id);
        writer::reset();
        provider::export_user_data(new approved_contextlist($user, 'local_evidencehub', [$context->id]));
        $data = writer::with_context($context)->get_data($this->path('privacy:path:reportfilters'));
        $this->assertCount(1, $data->filters);
        return $data->filters[0];
    }

    /**
     * A persistent of the pairs report as core's services would build it for a client: any context, any item.
     *
     * @param \context $context The context the client named.
     * @param int $itemid The item the client named.
     * @return int The persistent's id.
     */
    private function named_report(\context $context, int $itemid): int {
        $report = new report(0, (object) [
            'source' => hub_pairs::class,
            'type' => \core_reportbuilder\local\report\base::TYPE_SYSTEM_REPORT,
            'contextid' => $context->id,
            'component' => 'local_evidencehub',
            'area' => hub_pairs::AREA,
            'itemid' => $itemid,
        ]);
        return (int) $report->create()->get('id');
    }

    /**
     * The export names a stored-filters entry's hub context and template only where the subject may open the hub
     * and read the template: a persistent's context and item are whatever a client named to core's services. Run as
     * the administrator, who may see all of it; the subject is the one judged.
     *
     * Changes that must make it fail: naming a context the hub does not open in (another user's, by their full
     * name); naming the context to a subject without the hub's view capability there; naming a template outside the
     * hub context's subtree, or one the subject may not read; judging any of it for the current user.
     *
     * @return void
     */
    public function test_the_export_names_only_what_the_subject_may_open(): void {
        set_config('enabled', 1, 'core_competency');
        $this->setAdminUser();
        $dg = $this->getDataGenerator();
        $cgen = $dg->get_plugin_generator('core_competency');
        $system = \context_system::instance();
        $systemname = $system->get_context_name(false, false, false);
        $templateid = (int) $this->w['template']->get('id');
        $templatename = $this->w['template']->get('shortname');
        $categorya = \context_coursecat::instance($dg->create_category()->id);
        $categoryb = \context_coursecat::instance($dg->create_category()->id);
        $elsewhere = $cgen->create_template(['contextid' => $categoryb->id]);
        $views = ['local/evidencehub:view'];
        $reads = ['local/evidencehub:view', 'moodle/competency:templateview'];

        // The control: a subject who may open the hub and read the template has both named.
        $reader = $dg->create_user();
        $this->allow($reader, $reads);
        $entry = $this->exported_entry($reader, $this->named_report($system, $templateid));
        $this->assertSame([$templatename, $systemname], [$entry->template, $entry->context]);

        // Another user's context, which the hub never opens in: nothing is named, whatever the subject holds.
        $stranger = $dg->create_user(['firstname' => 'Hidden', 'lastname' => 'Stranger']);
        $prober = $dg->create_user();
        $this->allow($prober, $reads);
        $entry = $this->exported_entry($prober, $this->named_report(\context_user::instance($stranger->id), $templateid));
        $this->assertSame(['', ''], [$entry->template, $entry->context]);

        // A subject without the hub's view capability: nothing is named.
        $plain = $dg->create_user();
        $entry = $this->exported_entry($plain, $this->named_report($system, $templateid));
        $this->assertSame(['', ''], [$entry->template, $entry->context]);

        // A subject who may open the hub but not read templates: the context alone.
        $viewer = $dg->create_user();
        $this->allow($viewer, $views);
        $entry = $this->exported_entry($viewer, $this->named_report($system, $templateid));
        $this->assertSame(['', $systemname], [$entry->template, $entry->context]);

        // A template outside the hub category's subtree: the category alone, though the subject reads both.
        $crosser = $dg->create_user();
        $this->allow($crosser, $reads);
        $entry = $this->exported_entry($crosser, $this->named_report($categorya, (int) $elsewhere->get('id')));
        $this->assertSame(['', $categorya->get_context_name(false, false, false)], [$entry->template, $entry->context]);
        // And the control of that case: the same template under its own category is named.
        $insider = $dg->create_user();
        $this->allow($insider, $reads);
        $entry = $this->exported_entry($insider, $this->named_report($categoryb, (int) $elsewhere->get('id')));
        $this->assertSame(
            [$elsewhere->get('shortname'), $categoryb->get_context_name(false, false, false)],
            [$entry->template, $entry->context]
        );
    }

    /**
     * How many stored filter rows a user has of a report.
     *
     * @param \stdClass $user The user.
     * @param int $reportid The report.
     * @return int
     */
    private function stored(\stdClass $user, int $reportid): int {
        global $DB;
        return $DB->count_records(user_filter::TABLE, ['reportid' => $reportid, 'usercreated' => $user->id]);
    }

    /**
     * The stored filters of the plugin's reports are declared, found in the reader's own context, listed among its
     * users and exported there with the report's template and context named, the ones of a pairs report built under
     * another component included; another plugin's report filed under this component is not this plugin's. Run as
     * the administrator, never as the reader.
     *
     * Changes that must make it fail: the finder or the user list missing the rows (core's provider covers custom
     * reports only, so nobody would find them); the finder or the export cut by the component instead of the report's
     * source.
     *
     * @return void
     */
    public function test_the_stored_report_filters_are_found_and_exported(): void {
        [$reader, $otherreader, , $otherreport, $namedreport] = $this->stored_filters();
        $collection = provider::get_metadata(new \core_privacy\local\metadata\collection('local_evidencehub'));
        $declared = array_map(fn($item): string => $item->get_name(), $collection->get_collection());
        $this->assertContains(user_filter::TABLE, $declared);

        $context = \context_user::instance($reader->id);
        $found = provider::get_contexts_for_userid((int) $reader->id)->get_contextids();
        $this->assertSame([(int) $context->id], array_map('intval', $found));
        $userlist = new userlist($context, 'local_evidencehub');
        provider::get_users_in_context($userlist);
        $this->assertSame([(int) $reader->id], array_map('intval', $userlist->get_userids()));

        provider::export_user_data(new approved_contextlist($reader, 'local_evidencehub', [$context->id]));
        $data = writer::with_context($context)->get_data($this->path('privacy:path:reportfilters'));
        // The hub's own report, then the one built under the named component; never the other plugin's report.
        $this->assertCount(2, $data->filters);
        $entry = $data->filters[0];
        $this->assertSame($this->w['template']->get('shortname'), $entry->template);
        $this->assertSame(\context_system::instance()->get_context_name(false, false, false), $entry->context);
        $this->assertSame(['user:cohort_operator' => 1, 'user:cohort_value' => 3], (array) $entry->filters);
        $this->assertSame(['validity:status_value' => 4], (array) $data->filters[1]->filters);

        // The control: a user whose only stored filters are of another plugin's report under this component has no
        // context here.
        $outsider = $this->getDataGenerator()->create_user();
        user_filter_manager::set($otherreport, ['validity:status_value' => 2], (int) $outsider->id);
        $this->assertSame([], provider::get_contexts_for_userid((int) $outsider->id)->get_contextids());
        $outsiderlist = new userlist(\context_user::instance($outsider->id), 'local_evidencehub');
        provider::get_users_in_context($outsiderlist);
        $this->assertSame([], $outsiderlist->get_userids());
        // A user whose only stored filters are of the pairs report under the named component is found.
        $named = $this->getDataGenerator()->create_user();
        user_filter_manager::set($namedreport, ['validity:status_value' => 2], (int) $named->id);
        $namedcontext = \context_user::instance($named->id);
        $this->assertSame(
            [(int) $namedcontext->id],
            array_map('intval', provider::get_contexts_for_userid((int) $named->id)->get_contextids())
        );
        $namedlist = new userlist($namedcontext, 'local_evidencehub');
        provider::get_users_in_context($namedlist);
        $this->assertSame([(int) $named->id], array_map('intval', $namedlist->get_userids()));
        // And the other reader of this plugin's report finds their own context, not the first reader's.
        $this->assertSame(
            [(int) \context_user::instance($otherreader->id)->id],
            array_map('intval', provider::get_contexts_for_userid((int) $otherreader->id)->get_contextids())
        );
    }

    /**
     * The ways a reader's data is deleted, each reaching the stored filters.
     *
     * @return array Case name => [the delete method].
     */
    public static function deletions(): array {
        return ['for the user' => ['user'], 'for every user in the context' => ['context'], 'for listed users' => ['users']];
    }

    /**
     * Each delete method removes the reader's stored filters of the plugin's reports, entered through the finder's
     * context, the pairs report built under another component included, and leaves the other reader's of the same
     * report and the reader's of another plugin's report filed under this component.
     *
     * Changes that must make it fail: a delete that leaves the rows, or one cut by anything but the report's source
     * and the context's user.
     *
     * @param string $method user, context or users.
     * @return void
     */
    #[DataProvider('deletions')]
    public function test_the_stored_report_filters_are_deleted(string $method): void {
        [$reader, $otherreader, $reportid, $otherreport, $namedreport] = $this->stored_filters();
        $contextids = provider::get_contexts_for_userid((int) $reader->id)->get_contextids();
        $context = \context::instance_by_id((int) reset($contextids));
        $this->assertSame(1, $this->stored($reader, $reportid));
        $this->assertSame(1, $this->stored($reader, $namedreport));

        match ($method) {
            'user' => provider::delete_data_for_user(new approved_contextlist($reader, 'local_evidencehub', $contextids)),
            'context' => provider::delete_data_for_all_users_in_context($context),
            'users' => provider::delete_data_for_users(new approved_userlist($context, 'local_evidencehub', [(int) $reader->id])),
        };

        $this->assertSame(0, $this->stored($reader, $reportid));
        $this->assertSame(0, $this->stored($reader, $namedreport));
        $this->assertSame(1, $this->stored($otherreader, $reportid));
        $this->assertSame(1, $this->stored($reader, $otherreport));
    }

    /**
     * An approved list that holds the context's user and another reader deletes the context's user's stored filters
     * only: the other reader's rows of the same report stay.
     *
     * Changes that must make it fail: a delete that follows the list's ids instead of the context's user.
     *
     * @return void
     */
    public function test_the_users_delete_clears_the_contexts_user_only(): void {
        [$reader, $otherreader, $reportid] = $this->stored_filters();
        $context = \context_user::instance($reader->id);
        $this->assertSame(1, $this->stored($reader, $reportid));
        $this->assertSame(1, $this->stored($otherreader, $reportid));

        provider::delete_data_for_users(
            new approved_userlist($context, 'local_evidencehub', [(int) $reader->id, (int) $otherreader->id])
        );

        $this->assertSame(0, $this->stored($reader, $reportid));
        $this->assertSame(1, $this->stored($otherreader, $reportid));
    }

    /**
     * Deleting the account removes the reader's stored filters of the plugin's reports, which the finder could no
     * longer reach once the user context is gone, the pairs report built under another component included; another
     * reader's rows of the same report and the deleted reader's rows of another plugin's report filed under this
     * component stay.
     *
     * Changes that must make it fail: the user_deleted observer not clearing them, or clearing by anything but the
     * deleted user and the report's source.
     *
     * @return void
     */
    public function test_deleting_the_account_removes_the_stored_report_filters(): void {
        [$reader, $otherreader, $reportid, $otherreport, $namedreport] = $this->stored_filters();
        $this->assertSame(1, $this->stored($reader, $reportid));
        $this->assertSame(1, $this->stored($reader, $namedreport));

        delete_user($reader);

        $this->assertSame(0, $this->stored($reader, $reportid));
        $this->assertSame(0, $this->stored($reader, $namedreport));
        $this->assertSame(1, $this->stored($otherreader, $reportid));
        $this->assertSame(1, $this->stored($reader, $otherreport));
    }

    /**
     * A worker's account is deleted and core's cleanup removes the user context before anybody approves the deletion
     * request: the trail, the dossiers and the export requests that outlive the account are still found, listed,
     * exported and deleted, in the system context. Another worker with a context of their own is never reached there.
     *
     * @return void
     */
    public function test_a_deleted_worker_without_a_context_is_still_reached(): void {
        global $DB;
        $system = \context_system::instance();
        $worker = $this->w['a'];
        $ownexport = $this->getDataGenerator()->get_plugin_generator('local_evidencehub')->create_export([
            'requestedby' => $worker->id,
            'templateid' => $this->w['template']->get('id'),
        ]);
        $contexts = fn(): array => array_map('intval', provider::get_contexts_for_userid((int) $worker->id)->get_contextids());
        $this->assertNotContains((int) $system->id, $contexts(), 'Control: a user with a context is found in it alone.');

        delete_user($worker);
        // What core's hourly context_cleanup_task does to the context of a deleted account.
        $DB->delete_records('context', ['contextlevel' => CONTEXT_USER, 'instanceid' => $worker->id]);
        \context_helper::reset_caches();
        $this->assertFalse(\context_user::instance($worker->id, IGNORE_MISSING), 'Precondition: the context is gone.');
        $this->assertSame(['meta' => 0, 'status' => 0, 'audit' => 2, 'dossier' => 1], $this->rows_about('a'));

        $this->assertSame([(int) $system->id], $contexts());
        $userlist = new userlist($system, 'local_evidencehub');
        provider::get_users_in_context($userlist);
        $this->assertSame([(int) $worker->id], array_map('intval', $userlist->get_userids()));

        $this->export_context_data_for_user((int) $worker->id, $system, 'local_evidencehub');
        $trail = [get_string('pluginname', 'local_evidencehub'), get_string('privacy:path:trail', 'local_evidencehub')];
        $this->assertCount(2, writer::with_context($system)->get_data($trail)->entries);

        $other = $this->rows_about('b');
        provider::delete_data_for_user(new approved_contextlist($this->w['b'], 'local_evidencehub', [$system->id]));
        $this->assertSame($other, $this->rows_about('b'), 'A worker with a context was deleted through the system.');
        provider::delete_data_for_user(new approved_contextlist($worker, 'local_evidencehub', [$system->id]));
        $this->assertSame(['meta' => 0, 'status' => 0, 'audit' => 0, 'dossier' => 0], $this->rows_about('a'));
        $this->assertFalse($DB->record_exists('local_evidencehub_export', ['id' => $ownexport->id]));
        $this->assertSame($other, $this->rows_about('b'));
        $this->assertSame([], $contexts());
    }

    /**
     * An actor still finds and exports what they did about a worker whose context is gone, in the system context:
     * their own entries and dossiers alone. The system lists only the users without a context, so its deletions
     * never take an actor for one, and theirs leave the worker's rows.
     *
     * @return void
     */
    public function test_an_actor_exports_what_they_did_about_a_worker_without_a_context(): void {
        $system = \context_system::instance();
        $contexts = fn(string $name): array => array_map(
            'intval',
            provider::get_contexts_for_userid((int) $this->w[$name]->id)->get_contextids()
        );
        foreach (['verifier', 'requester', 'other'] as $name) {
            $this->assertNotContains((int) $system->id, $contexts($name), 'Control: every worker has a context.');
        }
        $this->remove_account('a');

        $this->assertEqualsCanonicalizing([(int) $system->id, $this->ctx('b')->id], $contexts('verifier'));
        $this->assertEqualsCanonicalizing(
            [(int) $system->id, $this->ctx('b')->id, $this->ctx('requester')->id],
            $contexts('requester')
        );
        $this->assertSame([], $contexts('other'));
        $this->assertSame([$this->ctx('b')->id], $contexts('b'), 'A worker who acted on nobody.');

        $this->export_context_data_for_user((int) $this->w['verifier']->id, $system, 'local_evidencehub');
        $writer = writer::with_context($system);
        $entries = $writer->get_data($this->path('privacy:path:trail'))->entries;
        $this->assertCount(1, $entries, 'Neither what the worker did, nor what the verifier did about b.');
        $this->assertSame(get_string('yes'), $entries[0]->byyou);
        $this->assertEquals($this->w['metaa']->userevidenceid, $entries[0]->userevidenceid);
        $this->assertSame([], (array) $writer->get_data($this->path('privacy:path:dossiers', $this->w['dossiera']->code)));

        writer::reset();
        $this->export_context_data_for_user((int) $this->w['requester']->id, $system, 'local_evidencehub');
        $writer = writer::with_context($system);
        $dossier = $writer->get_data($this->path('privacy:path:dossiers', $this->w['dossiera']->code));
        $this->assertSame(get_string('yes'), $dossier->createdbyyou);
        $this->assertSame([], (array) $writer->get_data($this->path('privacy:path:dossiers', $this->w['dossierb']->code)));
        $this->assertSame([], (array) $writer->get_data($this->path('privacy:path:trail')));
        $this->assertSame([], (array) $writer->get_data($this->path('privacy:path:requests')), 'They are in the own context.');

        writer::reset();
        $this->export_context_data_for_user((int) $this->w['other']->id, $system, 'local_evidencehub');
        $this->assertFalse(writer::with_context($system)->has_any_data());

        $userlist = new userlist($system, 'local_evidencehub');
        provider::get_users_in_context($userlist);
        $this->assertSame([(int) $this->w['a']->id], array_map('intval', $userlist->get_userids()));
        $kept = $this->rows_about('a');
        $this->assertSame(['meta' => 0, 'status' => 0, 'audit' => 2, 'dossier' => 1], $kept);
        foreach (['verifier', 'requester'] as $name) {
            provider::delete_data_for_user(new approved_contextlist($this->w[$name], 'local_evidencehub', [$system->id]));
        }
        $this->assertSame($kept, $this->rows_about('a'));
    }

    /**
     * An actor whose own context is gone too exports, in the system, what is about them and what they did about
     * another worker without a context, in one trail.
     *
     * @return void
     */
    public function test_a_deleted_actor_exports_both_sides_in_the_system(): void {
        $system = \context_system::instance();
        $this->getDataGenerator()->get_plugin_generator('local_evidencehub')->create_audit(
            $this->w['metab'],
            (int) $this->w['a']->id,
            audit::ACTION_VERIFIED
        );
        $this->remove_account('a');
        $trail = function () use ($system): array {
            writer::reset();
            $this->export_context_data_for_user((int) $this->w['a']->id, $system, 'local_evidencehub');
            return writer::with_context($system)->get_data($this->path('privacy:path:trail'))->entries;
        };
        $this->assertCount(2, $trail(), 'Control: worker b has a context, which holds what was done about them.');
        $this->remove_account('b');
        $this->assertCount(3, $trail());
    }

    /**
     * The other two deletions reach the rows of a worker without a context too: a list of users in the system, and
     * the system as a whole, which leaves every user with a context alone.
     *
     * @return void
     */
    public function test_the_system_deletions_reach_only_workers_without_a_context(): void {
        global $DB;
        $system = \context_system::instance();
        delete_user($this->w['a']);
        delete_user($this->w['b']);
        $DB->delete_records('context', ['contextlevel' => CONTEXT_USER, 'instanceid' => $this->w['a']->id]);
        \context_helper::reset_caches();
        $kept = $this->rows_about('b');
        $this->assertSame(1, $kept['dossier'], 'Precondition: b keeps rows, and a context until core cleans up.');

        $ids = [$this->w['b']->id];
        provider::delete_data_for_users(new approved_userlist($system, 'local_evidencehub', $ids));
        $this->assertSame(1, $this->rows_about('a')['dossier'], 'A worker who was not listed was deleted.');
        $this->assertSame($kept, $this->rows_about('b'));
        $ids[] = $this->w['a']->id;
        provider::delete_data_for_users(new approved_userlist($system, 'local_evidencehub', $ids));
        $this->assertSame(['meta' => 0, 'status' => 0, 'audit' => 0, 'dossier' => 0], $this->rows_about('a'));
        $this->assertSame($kept, $this->rows_about('b'));

        $DB->delete_records('context', ['contextlevel' => CONTEXT_USER, 'instanceid' => $this->w['b']->id]);
        \context_helper::reset_caches();
        provider::delete_data_for_all_users_in_context($system);
        $this->assertSame(['meta' => 0, 'status' => 0, 'audit' => 0, 'dossier' => 0], $this->rows_about('b'));
    }
}
