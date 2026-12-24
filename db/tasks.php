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
 * Scheduled tasks.
 *
 * @package    local_evidencehub
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$tasks = [
    [
        // Often: a certificate expires at midnight, and the hub's list reads the stored status until this runs. A run
        // with nothing due is one indexed read.
        'classname' => \local_evidencehub\task\evaluate_validity::class,
        'blocking' => 0,
        'minute' => '*/5',
        'hour' => '*',
        'day' => '*',
        'month' => '*',
        'dayofweek' => '*',
    ],
    [
        'classname' => \local_evidencehub\task\reconcile_validity::class,
        'blocking' => 0,
        'minute' => '41',
        'hour' => '3',
        'day' => '*',
        'month' => '*',
        'dayofweek' => '0',
    ],
    [
        'classname' => \local_evidencehub\task\cleanup_dossier_exports::class,
        'blocking' => 0,
        'minute' => '29',
        'hour' => '2',
        'day' => '*',
        'month' => '*',
        'dayofweek' => '*',
    ],
    [
        // Hourly: a round opens each Monday at 07:00 (site time) and spreads over runs, a capped chunk each.
        'classname' => \local_evidencehub\task\send_weekly_digest::class,
        'blocking' => 0,
        'minute' => '7',
        'hour' => '*',
        'day' => '*',
        'month' => '*',
        'dayofweek' => '*',
    ],
];
