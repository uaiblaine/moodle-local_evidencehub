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

use core_competency\api;
use local_evidencehub\local\details;
use local_evidencehub\local\dossier;
use local_evidencehub\tests\hub_scenario;
use local_evidencehub\tests\scenario;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;

/**
 * The sentences the pages build from a value are printed escaped once.
 *
 * The output classes build each sentence from the plain value (`get_string()` with the plain date or name) and the
 * templates print it with a double stash; before, the templates handed the value to `{{#str}}`, which prints the
 * lang string unescaped ({@see string_helper_arguments_test}, fleet D200, defect shape K41). The locked sentence
 * of the three hub pages is rendered through the page script, as a reader gets it.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(hub_choose_page::class)]
#[CoversClass(hub_matrix_page::class)]
#[CoversClass(hub_report_view::class)]
#[CoversClass(evidence_page::class)]
#[CoversClass(verify_page::class)]
final class string_helper_sinks_test extends \advanced_testcase {
    use hub_scenario;
    use scenario;

    /** @var string A name with every character that matters in an attribute or in text. */
    private const NASTY = 'O\'Brien "A&B" <i>';

    #[\Override]
    protected function setUp(): void {
        parent::setUp();
        $this->resetAfterTest();
        set_config('enabled', 1, 'core_competency');
    }

    #[\Override]
    protected function tearDown(): void {
        $_GET = [];
        parent::tearDown();
    }

    /**
     * Run the hub's page script with GET parameters and return what it printed.
     *
     * @param array $params The parameters.
     * @return string The HTML.
     */
    private function run_page(array $params): string {
        // The page script reads these from the global scope.
        global $CFG, $DB, $PAGE, $OUTPUT, $USER, $SITE;
        $_GET = $params;
        $level = ob_get_level();
        ob_start();
        try {
            require($CFG->dirroot . '/local/evidencehub/index.php');
        } finally {
            $html = '';
            while (ob_get_level() > $level) {
                $html = ob_get_clean() . $html;
            }
        }
        return $html;
    }

    /**
     * The three hub pages: the one before a template is chosen, the list and the matrix.
     *
     * @return array Page => [the view parameter, whether a template is named].
     */
    public static function hub_page_provider(): array {
        return [
            'choose' => ['', false],
            'list' => ['', true],
            'matrix' => [hub_matrix_page::VIEW, true],
        ];
    }

    /**
     * A category hub says it is locked to its category; the category's name, with a quote, an ampersand and a
     * bracket, appears once escaped inside the sentence. The category is the hub context that locks the page.
     *
     * @param string $view The view parameter.
     * @param bool $named Whether the request names a template.
     * @return void
     */
    #[DataProvider('hub_page_provider')]
    public function test_the_locked_sentence_is_escaped_once(string $view, bool $named): void {
        $this->setAdminUser();
        $category = $this->getDataGenerator()->create_category(['name' => self::NASTY]);
        $context = \context_coursecat::instance($category->id);
        [$competencyid] = $this->competencies(1, $context);
        $templateid = $this->template([$competencyid], $context);
        $params = ['contextid' => $context->id];
        if ($named) {
            $params['templateid'] = $templateid;
        }
        if ($view !== '') {
            $params['view'] = $view;
        }

        $plain = $context->get_context_name(false, false, false);
        // Format_string() strips the tag and keeps the quote and the ampersand unescaped: the plain spelling.
        $this->assertStringContainsString(
            'O\'Brien "A&B"',
            $plain,
            'Control: the name reaches the sentence in its plain spelling.'
        );
        $html = $this->run_page($params);

        $this->assertSame(
            1,
            preg_match('~<p class="local-evidencehub-rview-locked">(.*?)</p>~s', $html, $found),
            'The page carries the locked sentence.'
        );
        $this->assertSame(s(get_string('hublocked', 'local_evidencehub', $plain)), $found[1]);
        $this->assertStringContainsString('O&#039;Brien &quot;A&amp;B&quot;', $found[1]);
        $this->assertStringNotContainsString('&amp;amp;', $found[1]);
    }

    /**
     * The "until" sentence of a linked competency is the lang string built from the plain ISO date, printed
     * once. The date is a fixed shape, so the control is that the sentence is the text of its own span.
     *
     * @return void
     */
    public function test_the_validity_sentence_of_a_competency(): void {
        global $OUTPUT, $PAGE;
        // External observers recompute the pair: PostgreSQL holds them back while the test's transaction is open.
        $this->preventResetByRollback();
        $worker = $this->user_with();
        $generator = $this->getDataGenerator()->get_plugin_generator('core_competency');
        $framework = $generator->create_framework();
        $competency = $generator->create_competency(['competencyframeworkid' => $framework->get('id')]);
        $evidence = $this->evidence_of((int) $worker->id);
        $this->setUser($worker);
        details::save($evidence, $this->details_data(['expirydate' => 20990115]));
        $this->setAdminUser();
        api::create_user_evidence_competency($evidence, (int) $competency->get('id'));
        $this->setUser($worker);

        $page = new evidence_page((int) $worker->id);
        $export = $page->export_for_template($PAGE->get_renderer('core'));
        $pill = $export['items'][0]['competencies'][0];
        $this->assertSame('2099-01-15', $pill['expiry'], 'Control: the pill carries the plain date.');
        $this->assertSame(get_string('validuntil', 'local_evidencehub', '2099-01-15'), $pill['expirylabel']);

        $html = $OUTPUT->render_from_template('local_evidencehub/evidence_page', $export);
        $this->assertSame(
            1,
            preg_match('~<span class="text-muted small">([^<]*)</span>~', $html, $found),
            'The card carries the sentence.'
        );
        $this->assertSame(s($pill['expirylabel']), $found[1]);
    }

    /**
     * A revoked dossier's sentence, on the worker's page and on the public verification page, is the lang string
     * built from the plain date and printed once.
     *
     * @return void
     */
    public function test_the_revocation_sentences(): void {
        global $DB, $OUTPUT, $PAGE;
        $worker = $this->user_with();
        $creator = $this->getDataGenerator()->create_user();
        $this->setAdminUser();
        [$competencyid] = $this->competencies(1);
        $templateid = $this->template([$competencyid]);
        $revokedat = 1798761600;
        $generator = $this->getDataGenerator()->get_plugin_generator('local_evidencehub');
        $row = $generator->create_dossier([
            'userid' => $worker->id,
            'templateid' => $templateid,
            'createdby' => $creator->id,
            'revoked' => 1,
            'timerevoked' => $revokedat,
        ]);

        // The worker's list of shared dossiers.
        $this->setUser($worker);
        $time = userdate($revokedat, get_string('strftimedatetimeshort', 'core_langconfig'));
        $export = (new evidence_page((int) $worker->id))->export_for_template($PAGE->get_renderer('core'));
        $this->assertSame($time, $export['dossiers'][0]['revokedon'], 'Control: the plain date.');
        $html = $OUTPUT->render_from_template('local_evidencehub/evidence_page', $export);
        $this->assertSame(
            1,
            preg_match('~<span class="badge bg-danger text-white">([^<]*)</span>~', $html, $found),
            'The list carries the sentence.'
        );
        $this->assertSame(s(get_string('dossierrevokedon', 'local_evidencehub', $time)), $found[1]);

        // The public page.
        $dossier = $DB->get_record(dossier::TABLE, ['id' => $row->id], '*', MUST_EXIST);
        $day = userdate($revokedat, get_string('strftimedate', 'core_langconfig'));
        $export = (new verify_page($dossier, true, false))->export_for_template($PAGE->get_renderer('core'));
        $this->assertSame($day, $export['revokedon'], 'Control: the plain date.');
        $html = $OUTPUT->render_from_template('local_evidencehub/verify_page', $export);
        $this->assertSame(
            1,
            preg_match('~<div class="alert alert-danger local-evidencehub-verify-revoked">(.*?)</div>~s', $html, $found),
            'The page carries the sentence.'
        );
        $this->assertSame(s(get_string('verifyrevoked', 'local_evidencehub', $day)), $found[1]);
    }
}
