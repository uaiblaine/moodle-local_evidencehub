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

namespace local_evidencehub\event;

use core\event\base;

/**
 * A dossier export failed: nothing was prepared, or its stream stopped half-way.
 *
 * The reason is a code: core's error code, or the class of an error that has none. The message and the place are in
 * the ad hoc task's log alone, whose readers are the site's staff; a requester may be among this event's readers.
 *
 * @property-read array $other {
 *      - int templateid: the plan template.
 *      - string reason: the error's code.
 * }
 *
 * @package    local_evidencehub
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class dossier_export_failed extends base {
    /**
     * The event of one failed export: its user is the requester, whoever the task ran as.
     *
     * @param \stdClass $export The local_evidencehub_export row, failed.
     * @param \Throwable $error What failed it.
     * @return self
     */
    public static function create_from_export(\stdClass $export, \Throwable $error): self {
        // Null on a row from before the context was recorded; the category may be gone since.
        $context = \context::instance_by_id((int) ($export->contextid ?? 0), IGNORE_MISSING) ?: \context_system::instance();
        return self::create([
            'contextid' => $context->id,
            'objectid' => (int) $export->id,
            'userid' => (int) $export->requestedby,
            'other' => [
                'templateid' => (int) $export->templateid,
                'reason' => $error instanceof \moodle_exception
                    ? $error->errorcode
                    : (new \ReflectionClass($error))->getShortName(),
            ],
        ]);
    }

    /**
     * Initialise the fixed properties.
     *
     * @return void
     */
    #[\Override]
    protected function init(): void {
        $this->data['objecttable'] = 'local_evidencehub_export';
        $this->data['crud'] = 'u';
        $this->data['edulevel'] = self::LEVEL_OTHER;
    }

    /**
     * The localised event name.
     *
     * @return string
     */
    #[\Override]
    public static function get_name(): string {
        return get_string('eventdossierexportfailed', 'local_evidencehub');
    }

    /**
     * What happened, not localised.
     *
     * @return string
     */
    #[\Override]
    public function get_description(): string {
        return "The export with id '$this->objectid' of readiness dossiers requested by the user with id '$this->userid' for " .
            "the learning plan template with id '{$this->other['templateid']}' failed: '{$this->other['reason']}'.";
    }

    /**
     * The hub on that template.
     *
     * @return \moodle_url
     */
    #[\Override]
    public function get_url(): \moodle_url {
        return new \moodle_url('/local/evidencehub/index.php', [
            'contextid' => $this->contextid,
            'templateid' => $this->other['templateid'],
        ]);
    }

    /**
     * Refuse an event without its template or reason.
     *
     * @return void
     * @throws \coding_exception When a value is missing.
     */
    #[\Override]
    protected function validate_data(): void {
        parent::validate_data();
        foreach (['templateid', 'reason'] as $key) {
            if (!isset($this->other[$key])) {
                throw new \coding_exception("The '$key' value must be set in other.");
            }
        }
    }

    /**
     * The export row is not backed up, so the object id maps to nothing.
     *
     * @return string
     */
    #[\Override]
    public static function get_objectid_mapping(): string {
        return base::NOT_MAPPED;
    }

    /**
     * Neither value in other maps to anything on restore.
     *
     * @return array
     */
    #[\Override]
    public static function get_other_mapping(): array {
        return ['templateid' => base::NOT_MAPPED, 'reason' => base::NOT_MAPPED];
    }
}
