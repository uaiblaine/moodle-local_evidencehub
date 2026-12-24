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
 * Tests for the worker's evidence page.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace local_evidencehub\output;

use core_competency\api;
use local_evidencehub\local\details;
use local_evidencehub\local\meta;
use local_evidencehub\local\status;
use local_evidencehub\tests\scenario;
use PHPUnit\Framework\Attributes\CoversClass;

/**
 * What each viewer sees of a worker's evidence, and which actions are offered.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(evidence_page::class)]
final class evidence_page_test extends \advanced_testcase {
    use scenario;

    /** @var \stdClass The worker. */
    private \stdClass $worker;

    /** @var int The core evidence of a sensitive type. */
    private int $healthid;

    /** @var int The core evidence without details. */
    private int $bareid;

    #[\Override]
    protected function setUp(): void {
        parent::setUp();
        $this->resetAfterTest();
        set_config('enabled', 1, 'core_competency');
        $this->worker = $this->user_with();
        $health = $this->evidence_of((int) $this->worker->id);
        $this->healthid = (int) $health->get('id');
        $this->bareid = (int) $this->evidence_of((int) $this->worker->id)->get('id');
        $this->setUser($this->worker);
        $meta = details::save($health, $this->details_data([
            'typeid' => $this->type_id('aso'),
            'authcode' => 'CRM-123',
            'expirydate' => 20270115,
        ]));
        $this->setUser($this->user_with([
            'local/evidencehub:verify',
            'local/evidencehub:viewsensitive',
            'moodle/competency:userevidenceview',
        ]));
        details::reject((int) $meta->id, $this->seen((int) $meta->id), 'Unreadable.');
    }

    /**
     * The page's context as the current user sees it, items keyed by core evidence id.
     *
     * @return array
     */
    private function export(): array {
        global $PAGE;
        $context = (new evidence_page((int) $this->worker->id))->export_for_template($PAGE->get_renderer('core'));
        $context['items'] = array_column($context['items'], null, 'id');
        return $context;
    }

    /**
     * The worker sees everything of their own evidence and may edit and complete, never verify.
     *
     * @return void
     */
    public function test_the_owner_sees_their_details_and_actions(): void {
        $this->grant($this->worker, ['local/evidencehub:verify']);
        $this->setUser($this->worker);
        $export = $this->export();
        $health = $export['items'][$this->healthid];
        $this->assertTrue($export['canadd']);
        $this->assertFalse($health['restricted']);
        $this->assertSame('2026-01-15', $health['issuedate']);
        $this->assertSame('2027-01-15', $health['expirydate']);
        $this->assertSame('CRM-123', $health['authcode']);
        $this->assertSame('Unreadable.', $health['note']);
        $this->assertStringContainsString('text-white', $health['badgeclass']);
        $this->assertTrue($health['canedit']);
        $this->assertFalse($health['canverify'], 'The owner was offered to verify their own evidence.');
        $this->assertFalse($export['items'][$this->bareid]['hasdetails']);
        $this->assertTrue($export['items'][$this->bareid]['cancomplete']);
    }

    /**
     * A reader without viewsensitive sees the type and "restricted"; with it, the details.
     *
     * @return void
     */
    public function test_sensitive_details_need_viewsensitive(): void {
        global $OUTPUT;
        $reader = $this->user_with(['moodle/competency:userevidenceview']);
        $this->setUser($reader);
        $health = $this->export()['items'][$this->healthid];
        $this->assertTrue($health['restricted']);
        $this->assertNotEmpty($health['typename']);
        foreach (['issuedate', 'expirydate', 'issuer', 'hours', 'authcode', 'note'] as $hidden) {
            $this->assertArrayNotHasKey($hidden, $health);
        }
        $page = new evidence_page((int) $this->worker->id);
        $html = $OUTPUT->render_from_template('local_evidencehub/evidence_page', $page->export_for_template($OUTPUT));
        $this->assertStringContainsString(get_string('detailsrestricted', 'local_evidencehub'), $html);
        $this->assertStringNotContainsString('2027-01-15', $html);

        $this->grant($reader, ['local/evidencehub:viewsensitive']);
        $health = $this->export()['items'][$this->healthid];
        $this->assertFalse($health['restricted']);
        $this->assertSame('2026-01-15', $health['issuedate']);
        // A reader who neither manages nor verifies never sees the code nor the verifier's note.
        $this->assertArrayNotHasKey('authcode', $health);
        $this->assertArrayNotHasKey('note', $health);
    }

    /**
     * A restricted card carries the type only: neither the verification state nor who decided it and when, which
     * date the sensitive evidence's handling. The same reader with viewsensitive gets all three (the control).
     *
     * @return void
     */
    public function test_a_restricted_card_carries_no_decision(): void {
        global $DB, $OUTPUT;
        $verifierid = (int) $DB->get_field('local_evidencehub_meta', 'verifiedby', ['userevidenceid' => $this->healthid]);
        // A name the page prints as it is: generated names are random.
        $DB->update_record('user', (object) ['id' => $verifierid, 'firstname' => 'Vera', 'lastname' => 'Verifier']);
        $verifier = 'Vera Verifier';
        $rejected = meta::verify_label(meta::VERIFY_REJECTED);
        $reader = $this->user_with(['moodle/competency:userevidenceview']);
        $this->setUser($reader);

        $health = $this->export()['items'][$this->healthid];
        $this->assertTrue($health['restricted']);
        $this->assertNotEmpty($health['typename']);
        foreach (['statelabel', 'badgeclass', 'decidedby'] as $hidden) {
            $this->assertArrayNotHasKey($hidden, $health);
        }
        $page = new evidence_page((int) $this->worker->id);
        $html = $OUTPUT->render_from_template('local_evidencehub/evidence_page', $page->export_for_template($OUTPUT));
        $this->assertStringContainsString($health['typename'], $html);
        $this->assertStringNotContainsString($verifier, $html);
        $this->assertStringNotContainsString('>' . $rejected . '<', $html);

        $this->grant($reader, ['local/evidencehub:viewsensitive']);
        $health = $this->export()['items'][$this->healthid];
        $this->assertSame($rejected, $health['statelabel']);
        $this->assertStringContainsString($verifier, $health['decidedby']);
        $html = $OUTPUT->render_from_template('local_evidencehub/evidence_page', $page->export_for_template($OUTPUT));
        $this->assertStringContainsString($verifier, $html);
        $this->assertStringContainsString('>' . $rejected . '<', $html);
    }

    /**
     * A reader is offered no action; a verifier is offered to verify, with the code and the note.
     *
     * @return void
     */
    public function test_the_verify_action_follows_the_verify_rule(): void {
        $reader = $this->user_with(['moodle/competency:userevidenceview', 'local/evidencehub:viewsensitive']);
        $this->setUser($reader);
        $export = $this->export();
        $health = $export['items'][$this->healthid];
        $this->assertFalse($export['canadd']);
        $this->assertFalse($health['canverify']);
        $this->assertFalse($health['canedit']);
        $this->assertFalse($export['items'][$this->bareid]['cancomplete']);

        $this->grant($reader, ['local/evidencehub:verify']);
        $health = $this->export()['items'][$this->healthid];
        $this->assertTrue($health['canverify']);
        $this->assertSame('CRM-123', $health['authcode']);
        $this->assertSame('Unreadable.', $health['note']);
    }

    /**
     * A restricted row offers neither edit nor verification; the same viewer with viewsensitive gets
     * both, and a row of another type offers them all along.
     *
     * @return void
     */
    public function test_a_restricted_row_offers_no_action(): void {
        $manager = $this->user_with([
            'moodle/competency:userevidencemanage',
            'moodle/competency:userevidenceview',
            'local/evidencehub:verify',
        ]);
        $plainue = $this->evidence_of((int) $this->worker->id);
        $this->setUser($manager);
        $plain = details::save($plainue, $this->details_data());

        $items = $this->export()['items'];
        $health = $items[$this->healthid];
        $this->assertTrue($health['restricted']);
        $this->assertFalse($health['canedit']);
        $this->assertFalse($health['cancomplete']);
        $this->assertFalse($health['canverify']);
        $this->assertTrue($items[(int) $plain->userevidenceid]['canedit']);
        $this->assertTrue($items[(int) $plain->userevidenceid]['canverify']);

        $this->grant($manager, ['local/evidencehub:viewsensitive']);
        $health = $this->export()['items'][$this->healthid];
        $this->assertFalse($health['restricted']);
        $this->assertTrue($health['canedit']);
        $this->assertTrue($health['canverify']);
    }

    /**
     * Each linked competency shows the worker's validity of it; a restricted
     * evidence shows the status without the date, and viewsensitive shows the date.
     *
     * @return void
     */
    public function test_each_linked_competency_shows_its_validity(): void {
        // External observers recompute the pair: PostgreSQL holds them back while the test's transaction is open.
        $this->preventResetByRollback();
        $generator = $this->getDataGenerator()->get_plugin_generator('core_competency');
        $framework = $generator->create_framework();
        $competency = $generator->create_competency([
            'competencyframeworkid' => $framework->get('id'),
            'shortname' => 'Heights',
        ]);
        $plainue = $this->evidence_of((int) $this->worker->id);
        $this->setUser($this->worker);
        details::save($plainue, $this->details_data(['expirydate' => 20990115]));
        $this->setAdminUser();
        api::create_user_evidence_competency($plainue, (int) $competency->get('id'));
        api::create_user_evidence_competency($this->healthid, (int) $competency->get('id'));

        $reader = $this->user_with(['moodle/competency:userevidenceview']);
        $this->setUser($reader);
        $items = $this->export()['items'];
        $plain = $items[(int) $plainue->get('id')]['competencies'];
        $this->assertSame([[
            'name' => 'Heights',
            'statuslabel' => status::label(status::STATUS_VALID),
            'badgeclass' => 'bg-success text-white',
            'expiry' => '2099-01-15',
            'expirylabel' => get_string('validuntil', 'local_evidencehub', '2099-01-15'),
        ]], $plain);
        $health = $items[$this->healthid];
        $this->assertTrue($health['hascompetencies']);
        $this->assertSame(status::label(status::STATUS_VALID), $health['competencies'][0]['statuslabel']);
        $this->assertArrayNotHasKey('expiry', $health['competencies'][0], 'A restricted evidence showed a validity date.');
        $this->assertArrayNotHasKey('expirylabel', $health['competencies'][0], 'The line that prints the date stayed.');
        $this->assertFalse($items[$this->bareid]['hascompetencies']);

        $this->grant($reader, ['local/evidencehub:viewsensitive']);
        $health = $this->export()['items'][$this->healthid];
        $this->assertSame('2099-01-15', $health['competencies'][0]['expiry']);
    }

    /**
     * A sensitive evidence that decides the pair restricts the pill of every evidence linked to the
     * competency for a viewer without viewsensitive; with it, and for the owner, the pill is whole.
     *
     * @return void
     */
    public function test_a_restricted_deciding_evidence_restricts_every_pill(): void {
        // External observers recompute the pair: PostgreSQL holds them back while the test's transaction is open.
        $this->preventResetByRollback();
        $generator = $this->getDataGenerator()->get_plugin_generator('core_competency');
        $framework = $generator->create_framework();
        $competency = $generator->create_competency(['competencyframeworkid' => $framework->get('id')]);
        $plainue = $this->evidence_of((int) $this->worker->id);
        $healthue = $this->evidence_of((int) $this->worker->id);
        $this->setUser($this->worker);
        details::save($plainue, $this->details_data(['expirydate' => 20980115]));
        // The later expiry decides the pair.
        details::save($healthue, $this->details_data(['typeid' => $this->type_id('aso'), 'expirydate' => 20991231]));
        $this->setAdminUser();
        api::create_user_evidence_competency($plainue, (int) $competency->get('id'));
        api::create_user_evidence_competency($healthue, (int) $competency->get('id'));
        $restricted = [
            'statuslabel' => get_string('validityrestricted', 'local_evidencehub'),
            'badgeclass' => status::badge_class(null),
            'expiry' => null,
        ];
        $whole = [
            'statuslabel' => status::label(status::STATUS_VALID),
            'badgeclass' => status::badge_class(status::STATUS_VALID),
            'expiry' => '2099-12-31',
        ];
        $pill = fn(array $items, \core_competency\user_evidence $ue): array => array_intersect_key(
            $items[(int) $ue->get('id')]['competencies'][0],
            $restricted
        );

        $reader = $this->user_with(['moodle/competency:userevidenceview']);
        $this->setUser($reader);
        $items = $this->export()['items'];
        $this->assertSame($restricted, $pill($items, $plainue), 'A pill leaked the validity of a sensitive evidence.');
        $own = $items[(int) $healthue->get('id')]['competencies'][0];
        $this->assertSame($restricted['statuslabel'], $own['statuslabel']);
        $this->assertArrayNotHasKey('expiry', $own);

        $this->grant($reader, ['local/evidencehub:viewsensitive']);
        $this->assertSame($whole, $pill($this->export()['items'], $plainue));

        $this->setUser($this->worker);
        $this->assertSame($whole, $pill($this->export()['items'], $plainue));
    }

    /**
     * Names leave the export in their plain spelling and the template escapes them once.
     *
     * @return void
     */
    public function test_names_are_escaped_once(): void {
        global $OUTPUT;
        $name = 'Safety & Health < 2';
        $generator = $this->getDataGenerator()->get_plugin_generator('core_competency');
        $framework = $generator->create_framework();
        $competency = $generator->create_competency([
            'competencyframeworkid' => $framework->get('id'),
            'shortname' => $name,
        ]);
        $ue = $generator->create_user_evidence(['userid' => $this->worker->id, 'name' => $name]);
        $this->setAdminUser();
        api::create_user_evidence_competency($ue, (int) $competency->get('id'));
        $item = $this->export()['items'][(int) $ue->get('id')];
        $this->assertSame($name, $item['name']);
        $this->assertSame($name, $item['competencies'][0]['name']);
        $page = new evidence_page((int) $this->worker->id);
        $html = $OUTPUT->render_from_template('local_evidencehub/evidence_page', $page->export_for_template($OUTPUT));
        $this->assertStringContainsString('Safety &amp; Health &lt; 2', $html);
        $this->assertStringNotContainsString('&amp;amp;', $html);
    }

    /**
     * A verifier's button carries the digest of what the page shows, and evidence_page.js hands it to the form; the
     * owner, who never decides, gets none.
     *
     * @return void
     */
    public function test_the_verify_button_carries_the_digest(): void {
        global $PAGE;
        $this->setUser($this->worker);
        $this->assertSame('', $this->export()['items'][$this->healthid]['digest']);
        $this->setUser($this->user_with([
            'local/evidencehub:verify',
            'local/evidencehub:viewsensitive',
            'moodle/competency:userevidenceview',
        ]));
        $item = $this->export()['items'][$this->healthid];
        $digest = $this->seen($item['metaid']);
        $this->assertSame(64, strlen($digest));
        $this->assertSame($digest, $item['digest']);
        $html = $PAGE->get_renderer('core')->render_from_template('local_evidencehub/evidence_item', $item);
        $this->assertMatchesRegularExpression('~<button[^>]*data-action="verify"[^>]*data-digest="' . $digest . '"~', $html);
        foreach (['evidence_page', 'drawer'] as $module) {
            $this->assertStringContainsString(
                'digest: button.dataset.digest',
                file_get_contents(__DIR__ . "/../../amd/src/$module.js"),
                "$module.js opens the form without saying what was shown."
            );
        }
    }

    /**
     * The status of a linked competency is of today: past its expiry it reads expired before the task rewrites it.
     *
     * @return void
     */
    public function test_a_competencys_status_is_of_today(): void {
        global $DB;
        $this->setAdminUser();
        $this->setTimezone('UTC', 'UTC');
        $at = fn(string $day): int => (new \DateTimeImmutable($day, new \DateTimeZone('UTC')))->getTimestamp();
        $this->mock_clock_with_frozen($at('2026-06-15'));
        $generator = $this->getDataGenerator()->get_plugin_generator('core_competency');
        $competency = $generator->create_competency(['competencyframeworkid' => $generator->create_framework()->get('id')]);
        $meta = $this->getDataGenerator()->get_plugin_generator('local_evidencehub')->create_evidence([
            'userid' => $this->worker->id,
            'competencyid' => $competency->get('id'),
            'issuedate' => 20250101,
            'expirydate' => 20260615,
        ]);
        $label = fn(): string => $this->export()['items'][(int) $meta->userevidenceid]['competencies'][0]['statuslabel'];
        $this->assertSame(status::label(status::STATUS_CRITICAL), $label());
        $this->mock_clock_with_frozen($at('2026-06-16'));
        $this->assertSame(status::label(status::STATUS_EXPIRED), $label());
        $stored = (int) $DB->get_field('local_evidencehub_status', 'status', ['userid' => $this->worker->id]);
        $this->assertSame(status::STATUS_CRITICAL, $stored, 'Viewing the page wrote the status.');
    }

    /**
     * Each action's name says which evidence it acts on, its own text first.
     *
     * @return void
     */
    public function test_each_action_names_its_evidence(): void {
        global $PAGE;
        $second = $this->evidence_of((int) $this->worker->id);
        $second->set('name', 'Fish & chips');
        $second->update();
        $this->setAdminUser();
        $data = (new evidence_page((int) $this->worker->id))->export_for_template($PAGE->get_renderer('core'));
        $html = $PAGE->get_renderer('core')->render_from_template('local_evidencehub/evidence_page', $data);
        foreach (['edit' => 'Edit', 'complete' => 'Complete details', 'verify' => 'Verify or reject'] as $action => $text) {
            preg_match_all('~<button[^>]*data-action="' . $action . '"[^>]*aria-label="([^"]*)"~', $html, $matches);
            $this->assertNotEmpty($matches[1], $action);
            $this->assertSame(substr_count($html, 'data-action="' . $action . '"'), count(array_unique($matches[1])), $action);
            foreach ($matches[1] as $label) {
                $this->assertStringStartsWith("$text: ", $label);
            }
        }
        $this->assertStringContainsString('aria-label="Complete details: Fish &amp; chips"', $html);
        $this->assertStringContainsString('aria-label="Link competencies: Fish &amp; chips"', $html);
    }

    /**
     * Revoking a dossier asks first, naming it: core's confirmation, which prints the question as HTML, so a name with
     * markup in it is escaped for that sink and again for the attribute.
     *
     * @return void
     */
    public function test_revoking_asks_first(): void {
        global $PAGE;
        $this->setAdminUser();
        $template = $this->getDataGenerator()->get_plugin_generator('core_competency')
            ->create_template(['shortname' => 'Fish & chips']);
        $this->getDataGenerator()->get_plugin_generator('local_evidencehub')->create_dossier([
            'userid' => $this->worker->id,
            'templateid' => $template->get('id'),
            'createdby' => get_admin()->id,
        ]);
        $output = $PAGE->get_renderer('core');
        $data = (new evidence_page((int) $this->worker->id))->export_for_template($output);
        $html = $output->render_from_template('local_evidencehub/evidence_page', $data);
        $this->assertMatchesRegularExpression(
            '~<button type="submit"[^>]*data-modal="confirmation" data-modal-type="delete" '
                . 'data-modal-content="Revoke the dossier for Fish &amp;amp; chips of ~',
            $html
        );
        // Core clicks the button again after a yes: a destination would turn the POST into a GET.
        $this->assertStringNotContainsString('data-modal-destination', $html);
    }
}
