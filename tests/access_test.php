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
 * Tests for the capabilities the plugin declares.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace local_evidencehub;

use PHPUnit\Framework\Attributes\CoversNothing;

/**
 * What db/access.php declares, read from the file.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversNothing]
final class access_test extends \basic_testcase {
    /**
     * A capability held over a worker shows or sends that worker's data, so each declares the personal data risk;
     * without it, core lets anyone who may override "safe" capabilities hand it on.
     *
     * @return void
     */
    public function test_every_capability_over_a_worker_declares_the_personal_risk(): void {
        global $CFG;
        $capabilities = [];
        require($CFG->dirroot . '/local/evidencehub/db/access.php');
        $overworkers = array_filter($capabilities, fn(array $capability): bool => $capability['contextlevel'] === CONTEXT_USER);
        $this->assertArrayHasKey('local/evidencehub:receivealerts', $overworkers);
        foreach ($overworkers as $name => $capability) {
            $this->assertSame(RISK_PERSONAL, ($capability['riskbitmask'] ?? 0) & RISK_PERSONAL, $name);
        }
    }
}
