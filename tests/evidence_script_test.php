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
 * Tests for the evidence page's script.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace local_evidencehub;

use local_evidencehub\tests\scenario;
use PHPUnit\Framework\Attributes\CoversNothing;

/**
 * Who opens evidence.php about another person, and whose navigation the page asks core for.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversNothing]
final class evidence_script_test extends \advanced_testcase {
    use scenario;

    /** @var \stdClass The worker. */
    private \stdClass $worker;

    /** @var string The name of the worker's evidence. */
    private string $evidence;

    #[\Override]
    protected function setUp(): void {
        parent::setUp();
        $this->resetAfterTest();
        set_config('enabled', 1, 'core_competency');
        $this->worker = $this->user_with();
        $this->evidence = $this->evidence_of((int) $this->worker->id)->get('name');
        // The forum's links in a person's menu, and nothing else core adds there for a viewer without viewdetails.
        set_config('navadduserpostslinks', 1);
        set_config('messaging', 0);
        set_config('enableblogs', 0);
        set_config('enablenotes', 0);
    }

    #[\Override]
    protected function tearDown(): void {
        $_GET = [];
        parent::tearDown();
    }

    /**
     * Run the page script about the worker as the current user.
     *
     * @return string The HTML.
     */
    private function run_page(): string {
        // The page script reads these from the global scope.
        global $CFG, $DB, $PAGE, $OUTPUT, $USER, $SITE, $SESSION;
        $PAGE = new \moodle_page();
        $OUTPUT = new \bootstrap_renderer();
        $_GET = ['userid' => $this->worker->id];
        $level = ob_get_level();
        ob_start();
        try {
            require($CFG->dirroot . '/local/evidencehub/evidence.php');
        } finally {
            $html = '';
            while (ob_get_level() > $level) {
                $html = ob_get_clean() . $html;
            }
        }
        return $html;
    }

    /**
     * Build the navigation the page's layout asks for, which PHPUnit's command line output leaves out, with a warning
     * of PHP stopping it as a site that displays developer messages does.
     *
     * @return void
     */
    private function build_navigation(): void {
        global $PAGE;
        set_error_handler(static function (int $level, string $message): never {
            throw new \ErrorException($message, 0, $level);
        }, E_WARNING);
        try {
            $PAGE->settingsnav->initialise();
        } finally {
            restore_error_handler();
        }
    }

    /**
     * A reviewer who may read the evidence and not the profile opens the page: core is not asked for the worker's own
     * menu, which would hold nothing for them and on which the forum's callback fails. With the profile, it is asked.
     *
     * @return void
     */
    public function test_a_reviewer_without_the_profile_opens_the_page(): void {
        global $PAGE;
        $context = \context_user::instance($this->worker->id);
        $reviewer = $this->user_with(['moodle/competency:userevidenceview']);
        $this->setUser($reviewer);
        $this->assertFalse(has_capability('moodle/user:viewdetails', $context), 'Precondition: no profile.');

        $html = $this->run_page();
        $this->build_navigation();

        $this->assertStringContainsString($this->evidence, $html);
        $this->assertSame(fullname($this->worker), $PAGE->heading, 'The heading still names the worker.');
        $this->assertSame([], $PAGE->navigation->get_extending_users());

        $this->grant($reviewer, ['moodle/user:viewdetails']);
        $html = $this->run_page();
        $this->build_navigation();

        $this->assertStringContainsString($this->evidence, $html);
        $menu = $PAGE->navigation->find('user' . $this->worker->id, \navigation_node::TYPE_USER);
        $this->assertContains(
            get_string('forumposts', 'forum'),
            array_map(fn(\navigation_node $node): string => (string) $node->text, iterator_to_array($menu->children, false)),
            'Control: the forum\'s callback runs for the worker\'s menu.'
        );
        $this->assertSame(
            [(int) $this->worker->id],
            array_map(fn(\stdClass $user): int => (int) $user->id, $PAGE->navigation->get_extending_users()),
            'Control: a viewer of the profile keeps the worker\'s menu.'
        );
    }

    /**
     * With messaging on, as core installs it, the worker's menu is never empty: a reviewer without the profile in the
     * worker's own context keeps it, and with it the page's place in the navigation. Here core shows them the profile
     * all the same, as the teacher of a course the worker is in.
     *
     * @return void
     */
    public function test_messaging_keeps_the_menu_of_a_reviewer_without_the_profile(): void {
        global $PAGE;
        set_config('messaging', 1);
        $context = \context_user::instance($this->worker->id);
        $reviewer = $this->user_with(['moodle/competency:userevidenceview']);
        $course = $this->getDataGenerator()->create_course();
        $this->getDataGenerator()->enrol_user($this->worker->id, $course->id, 'student');
        $this->getDataGenerator()->enrol_user($reviewer->id, $course->id, 'editingteacher');
        $this->setUser($reviewer);
        $this->assertFalse(has_capability('moodle/user:viewdetails', $context), 'Precondition: not in the worker\'s context.');
        $this->assertTrue(\core\user::can_view_profile($this->worker), 'Precondition: core shows the profile.');

        $html = $this->run_page();
        $this->build_navigation();

        $this->assertStringContainsString($this->evidence, $html);
        $menu = $PAGE->navigation->find('user' . $this->worker->id, \navigation_node::TYPE_USER);
        $this->assertInstanceOf(\navigation_node::class, $menu, 'The worker\'s menu is in the navigation.');
        $this->assertTrue($menu->isactive, 'The page stands under the worker in the breadcrumb.');
        $this->assertContains(
            get_string('forumposts', 'forum'),
            array_map(fn(\navigation_node $node): string => (string) $node->text, iterator_to_array($menu->children, false)),
            'The forum\'s callback ran on the menu.'
        );
    }

    /**
     * Without the reading of the worker's evidence the page is refused before it names the worker.
     *
     * @return void
     */
    public function test_a_viewer_of_the_profile_alone_is_refused(): void {
        global $PAGE;
        $viewer = $this->user_with(['moodle/user:viewdetails']);
        $this->setUser($viewer);
        try {
            $this->run_page();
            $this->fail('The page opened without the reading of the evidence.');
        } catch (\required_capability_exception $e) {
            $this->assertSame('nopermissions', $e->errorcode);
        }
        $this->assertSame([], $PAGE->navigation->get_extending_users());

        $this->grant($viewer, ['moodle/competency:userevidenceview']);
        $this->assertStringContainsString($this->evidence, $this->run_page(), 'Control: the same viewer, granted.');
    }
}
