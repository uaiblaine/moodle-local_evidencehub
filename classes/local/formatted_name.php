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

/**
 * A stored name that format_string() formats when it is read, for a list whose names may never be printed.
 *
 * It stands where a formatted string would, as core's lang_string does: the escaped spelling a select's option wants.
 *
 * @package    local_evidencehub
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class formatted_name implements \Stringable {
    /**
     * A name and where it is formatted.
     *
     * @param string $name The stored name.
     * @param \context $context The context to format it in.
     */
    public function __construct(
        /** @var string The stored name. */
        private readonly string $name,
        /** @var \context The context to format it in. */
        private readonly \context $context,
    ) {
    }

    /**
     * The formatted name, escaped.
     *
     * @return string
     */
    #[\Override]
    public function __toString(): string {
        return format_string($this->name, true, ['context' => $this->context]);
    }
}
