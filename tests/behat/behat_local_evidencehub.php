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
 * Behat page resolution and steps for local_evidencehub.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

require_once(__DIR__ . '/../../../../lib/behat/behat_base.php');

use Behat\Mink\Exception\ExpectationException;
use Moodle\BehatExtension\Exception\SkippedException;

/**
 * Named pages of the plugin, for "I am on the ... page" steps, and the matrix's layout shift measurement.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class behat_local_evidencehub extends behat_base {
    /**
     * The URL of a page about one thing: "Evidence" takes a username, "Policies" a framework's idnumber,
     * "Hub" a site-level plan template's short name (its list, the data report, which opens on the
     * pairs needing attention), "Matrix" likewise, the matrix at 100 workers a page in the scope "All",
     * under the reader's stored filters, "Dossier verification" a username: the public page of the latest
     * dossier issued about that user.
     *
     * @param string $type The page type.
     * @param string $identifier The username, the framework's idnumber or the template's short name.
     * @return moodle_url
     * @throws Exception On an unknown page type.
     */
    protected function resolve_page_instance_url(string $type, string $identifier): moodle_url {
        global $DB;
        return match (strtolower($type)) {
            'evidence' => new moodle_url('/local/evidencehub/evidence.php', [
                'userid' => $this->get_user_id_by_identifier($identifier),
            ]),
            'policies' => new moodle_url('/local/evidencehub/policies.php', [
                'frameworkid' => $DB->get_field('competency_framework', 'id', ['idnumber' => $identifier], MUST_EXIST),
            ]),
            'hub' => new moodle_url('/local/evidencehub/index.php', [
                'contextid' => context_system::instance()->id,
                'templateid' => $DB->get_field('competency_template', 'id', ['shortname' => $identifier], MUST_EXIST),
            ]),
            'matrix' => new moodle_url('/local/evidencehub/index.php', [
                'contextid' => context_system::instance()->id,
                'templateid' => $DB->get_field('competency_template', 'id', ['shortname' => $identifier], MUST_EXIST),
                'view' => 'matrix',
                'scope' => 'all',
                'perpage' => 100,
            ]),
            'dossier verification' => new moodle_url('/local/evidencehub/verify.php', [
                'code' => $DB->get_field_sql(
                    'SELECT code FROM {local_evidencehub_dossier} WHERE userid = :userid ORDER BY id DESC',
                    ['userid' => $this->get_user_id_by_identifier($identifier)],
                    IGNORE_MULTIPLE
                ),
            ]),
            default => throw new Exception('Unrecognised local_evidencehub page type "' . $type . '."'),
        };
    }

    /**
     * Require the last dossier export to be done, or fail with what its task logged: the page only says it failed.
     *
     * @Then /^the last readiness dossier export should be ready$/
     * @return void
     * @throws ExpectationException When there is none, or it is not done.
     */
    public function the_last_readiness_dossier_export_should_be_ready(): void {
        global $DB;
        $exports = $DB->get_records('local_evidencehub_export', null, 'id DESC', 'id, status', 0, 1);
        $export = reset($exports);
        if ($export && (int) $export->status === \local_evidencehub\local\export::STATUS_DONE) {
            return;
        }
        $logs = $DB->get_records(
            'task_log',
            ['classname' => \local_evidencehub\task\build_dossier_export::class],
            'id DESC',
            'id, output',
            0,
            1
        );
        $log = reset($logs);
        throw new ExpectationException(
            'The last dossier export is not ready' . ($export ? ' (status ' . $export->status . ')' : ': there is none')
                . '. Its task logged: ' . ($log ? $log->output : 'nothing'),
            $this->getSession()
        );
    }

    /**
     * Scroll the page so that an element sits in the middle of the window.
     *
     * The bulk dock is sticky at the bottom of the window while the rows below it are still to scroll by, so
     * an element near the window's bottom edge can sit under it; a person scrolls it away, and so does this.
     *
     * @When /^I scroll "(?P<element_string>(?:[^"]|\\")*)" "(?P<selector_string>[^"]*)" to the middle of the window$/
     * @param string $element The element's locator.
     * @param string $selectortype The selector type.
     * @return void
     */
    public function i_scroll_to_the_middle_of_the_window(string $element, string $selectortype): void {
        $node = $this->get_selected_node($selectortype, $element);
        $this->execute_script('(function () {
            var node = document.evaluate(' . json_encode($node->getXpath()) . ', document, null,
                XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
            node.scrollIntoView({block: "center"});
        })()');
    }

    /**
     * Sum the page's layout shifts since it loaded, as the Cumulative Layout Shift metric does: every
     * layout-shift entry without recent input, read from a PerformanceObserver with buffered entries
     * (Chrome keeps them out of performance.getEntriesByType()).
     *
     * @Then /^the layout shift of the page should be at most "(?P<limit_string>[^"]*)"$/
     * @param string $limit The largest sum accepted, e.g. 0.01.
     * @return void
     * @throws ExpectationException When the page shifted more.
     * @throws SkippedException When the browser does not support layout-shift entries.
     */
    public function the_layout_shift_of_the_page_should_be_at_most(string $limit): void {
        $supported = $this->evaluate_script('(function () {
            return typeof PerformanceObserver !== "undefined"
                && (PerformanceObserver.supportedEntryTypes || []).indexOf("layout-shift") !== -1;
        })()');
        if (!$supported) {
            throw new SkippedException('This browser does not report layout shifts.');
        }
        // The buffered entries reach the callback in a task queued by observe(), before the timer;
        // takeRecords() collects any the callback has not seen yet.
        $this->execute_script('(function () {
            var sum = 0;
            var add = function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.hadRecentInput) {
                        sum += entry.value;
                    }
                });
            };
            delete window.localEvidencehubLayoutShift;
            var observer = new PerformanceObserver(function (list) {
                add(list.getEntries());
            });
            observer.observe({type: "layout-shift", buffered: true});
            setTimeout(function () {
                add(observer.takeRecords());
                observer.disconnect();
                window.localEvidencehubLayoutShift = sum;
            }, 250);
        })()');
        $result = $this->spin(
            function (): ?array {
                return $this->evaluate_script('(function () {
                    return window.localEvidencehubLayoutShift === undefined ? null : {shift: window.localEvidencehubLayoutShift};
                })()');
            },
            false,
            10,
            new ExpectationException('The layout shift of the page could not be read.', $this->getSession()),
            true
        );
        $shift = (float) $result['shift'];
        if ($shift > (float) $limit) {
            throw new ExpectationException(
                'The page shifted its layout by ' . round($shift, 4) . ', more than ' . $limit . '.',
                $this->getSession()
            );
        }
    }
}
