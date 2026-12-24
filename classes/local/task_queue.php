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

namespace local_evidencehub\local;

use core\task\adhoc_task;
use core\task\manager;

/**
 * Queues an ad hoc task once while an equal one still waits.
 *
 * Core's own duplicate check ({@see manager::queue_adhoc_task()}) also finds a task that is running: a change made
 * while it runs would be lost for whatever the task has done already.
 *
 * @package    local_evidencehub
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class task_queue {
    /**
     * Queue a task unless an equal one, of the same class and custom data, waits to start.
     *
     * The waiting row is written, unchanged, before it is trusted: inside a transaction that holds it until the commit,
     * so the task cannot start before what the caller wrote can be read.
     *
     * @param adhoc_task $task The task, without a user or a time of its own.
     * @return void
     */
    public static function once(adhoc_task $task): void {
        global $DB;
        $record = manager::record_from_adhoc_task($task);
        $customdata = $DB->sql_compare_text('customdata', \core_text::strlen($record->customdata) + 1);
        $waiting = "classname = :classname AND timestarted IS NULL
                    AND (attemptsavailable > 0 OR attemptsavailable IS NULL) AND $customdata = :customdata";
        $params = ['classname' => $record->classname, 'customdata' => $record->customdata];
        $DB->execute("UPDATE {task_adhoc} SET nextruntime = nextruntime WHERE $waiting", $params);
        if (!$DB->record_exists_select('task_adhoc', $waiting, $params)) {
            manager::queue_adhoc_task($task);
        }
    }
}
