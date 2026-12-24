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

namespace local_evidencehub\output;

/**
 * The accessible name of a button repeated for each item of a page: its own text, then the item it acts on.
 *
 * The text comes first, so the name starts with what is printed, as voice control needs.
 *
 * @package    local_evidencehub
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class action_label {
    /**
     * The name of a button for one item.
     *
     * @param string $action The button's text.
     * @param string $name The item's name, plain.
     * @return string The label, plain.
     */
    public static function of(string $action, string $name): string {
        return get_string('actionlabel', 'local_evidencehub', (object) ['action' => $action, 'name' => $name]);
    }
}
