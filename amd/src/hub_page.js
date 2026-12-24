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
 * The evidence hub's matrix page: the checkbox in the heading selects or clears every worker of the page, and each
 * cell's button opens the pair's inspection drawer. The workers' checkboxes post workers[] with the dossier export.
 *
 * @module     local_evidencehub/hub_page
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {open as openDrawer} from 'local_evidencehub/drawer';
import Notification from 'core/notification';

const REGION = '[data-region="local-evidencehub-hub"]';
const SELECTALL = '[data-action="selectall"]';
const ROW = '[data-region="worker"]';
const INSPECT = '[data-action="inspect"]';
const EXPORTFORM = '.local-evidencehub-matrix-form';

/** How long a second export is ignored, in milliseconds: a streamed ZIP leaves the page, and its button, as they are. */
const POST_GUARD = 3000;

/**
 * Make the heading checkbox reflect the rows: ticked when all are, mixed when some are.
 *
 * @param {HTMLElement} region The matrix page.
 */
const reflect = (region) => {
    const all = region.querySelector(SELECTALL);
    if (!all) {
        return;
    }
    const rows = [...region.querySelectorAll(ROW)];
    const ticked = rows.filter((row) => row.checked).length;
    all.checked = rows.length > 0 && ticked === rows.length;
    all.indeterminate = ticked > 0 && ticked < rows.length;
};

/**
 * Let one export out of a double click: a submission that follows another within the guard is dropped.
 *
 * The button is not disabled: its name and value are part of what the form posts.
 *
 * @param {HTMLFormElement} form The form of the matrix.
 */
const guardExport = (form) => {
    let posted = null;
    form.addEventListener('submit', (event) => {
        const now = Date.now();
        if (posted !== null && now - posted < POST_GUARD) {
            event.preventDefault();
            return;
        }
        posted = now;
    });
};

/**
 * Bind the selection checkboxes, the drawer buttons and the export of the matrix page.
 */
export const init = () => {
    const region = document.querySelector(REGION);
    if (!region) {
        return;
    }
    // A page restored from the history keeps its ticks.
    reflect(region);
    region.querySelectorAll(EXPORTFORM).forEach(guardExport);
    region.addEventListener('change', (event) => {
        if (event.target.matches(SELECTALL)) {
            region.querySelectorAll(ROW).forEach((row) => {
                row.checked = event.target.checked;
            });
        }
        if (event.target.matches(SELECTALL) || event.target.matches(ROW)) {
            reflect(region);
        }
    });
    region.addEventListener('click', (event) => {
        const button = event.target.closest(INSPECT);
        if (!button || !region.contains(button)) {
            return;
        }
        event.preventDefault();
        openDrawer(button, parseInt(region.dataset.contextid, 10), parseInt(region.dataset.templateid, 10))
            .catch(Notification.exception);
    });
};
