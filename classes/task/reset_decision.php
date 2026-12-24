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

namespace local_evidencehub\task;

use local_evidencehub\local\alerts;
use local_evidencehub\local\details;
use local_evidencehub\local\status_repository;

/**
 * Send a decided evidence back to pending after a change whose reset could not be written at once, because another
 * writer held the row ({@see details::apply_edit_rule_or_queue()}).
 *
 * Custom data: metaid, actorid (who changed the evidence, not entitled to keep the decision) and changed (when).
 *
 * @package    local_evidencehub
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class reset_decision extends \core\task\adhoc_task {
    /**
     * The task's name.
     *
     * @return string
     */
    #[\Override]
    public function get_name(): string {
        return get_string('taskresetdecision', 'local_evidencehub');
    }

    /**
     * Reset the decision unless it was taken after the change, then recompute what the evidence proves.
     *
     * A lock still held fails the task, and core retries it later.
     *
     * @return void
     */
    #[\Override]
    public function execute(): void {
        global $DB;
        $data = (object) $this->get_custom_data();
        $meta = $DB->get_record(details::TABLE, ['id' => (int) $data->metaid]);
        if (!$meta) {
            mtrace('The evidence is gone.');
            return;
        }
        $reset = details::reset_decided_before($meta, (int) $data->actorid, (int) $data->changed);
        mtrace($reset ? 'Sent the decision back to pending.' : 'No decision to send back.');
        if ((int) $meta->verifystatus === \local_evidencehub\local\meta::VERIFY_PENDING) {
            alerts::request_verification((int) $meta->id);
        }
        if (\core_competency\api::is_enabled()) {
            status_repository::recompute_for_userevidence((int) $meta->userevidenceid);
        }
    }
}
