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

use local_evidencehub\local\status_repository;

/**
 * Recompute every pair that may have a status, healing whatever a missed event left behind.
 *
 * @package    local_evidencehub
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class reconcile_validity extends \core\task\scheduled_task {
    /** @var string The plugin setting that holds the last worker an unfinished pass has done. */
    public const string RESUME = 'reconcileafter';

    /**
     * Keep the last worker done; a seam for the tests.
     *
     * @param int $userid The worker.
     * @return void
     */
    protected function remember(int $userid): void {
        set_config(self::RESUME, $userid, 'local_evidencehub');
    }

    /**
     * The task's name.
     *
     * @return string
     */
    #[\Override]
    public function get_name(): string {
        return get_string('taskreconcilevalidity', 'local_evidencehub');
    }

    /**
     * Recompute the whole site, a range of workers at a time.
     *
     * The last worker done is kept in the plugin config (reconcileafter) until the end of the pass: when the process
     * is killed, core runs the task again, and that run goes on from there instead of from the first worker.
     *
     * @return void
     */
    #[\Override]
    public function execute(): void {
        if (!\core_competency\api::is_enabled()) {
            mtrace('Competencies are not enabled.');
            return;
        }
        $after = (int) get_config('local_evidencehub', self::RESUME);
        if ($after > 0) {
            mtrace("Resuming after user $after.");
        }
        $counts = status_repository::recompute_pairs(null, null, $after, $this->remember(...));
        unset_config(self::RESUME, 'local_evidencehub');
        mtrace("Reconciled {$counts['pairs']} pairs: {$counts['stored']} with a validity status, {$counts['failed']} failed.");
    }
}
