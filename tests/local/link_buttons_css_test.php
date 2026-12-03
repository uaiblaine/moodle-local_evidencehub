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
 * Tests for the plugin's link buttons.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace local_evidencehub\local;

use PHPUnit\Framework\Attributes\CoversNothing;

/**
 * The plugin's standalone link buttons and "Clear all" carry no underline, at rest or hovered, in either colour mode:
 * the last rules of styles.css list them, outweigh core's dark-mode underline of a region's links and Bootstrap's
 * hover, and every btn-link the plugin draws is in the list.
 *
 * They are actions standing on their own, never a link inside prose, so the pointer changes their ink and the focus
 * ring marks the keyboard.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversNothing]
final class link_buttons_css_test extends \advanced_testcase {
    /** @var string The two ids every page's content sits under. */
    private const PAGE = '#page-wrapper #page';

    /**
     * What tells each kind of link button apart in the markup, and the selector of the list that covers it.
     *
     * @return array marker => selector.
     */
    private static function covered(): array {
        return [
            'local-evidencehub-rview-linkbtn' => self::PAGE . ' .local-evidencehub-rview .local-evidencehub-rview-linkbtn',
            'actionremoveoverride' => self::PAGE . ' .local-evidencehub-competencies .btn-link',
            'actionlink' => self::PAGE . ' .local-evidencehub-item .btn-link',
        ];
    }

    /**
     * The stylesheet's text.
     *
     * @return string The contents of styles.css.
     */
    private function css(): string {
        return (string) file_get_contents(dirname(__DIR__, 2) . '/styles.css');
    }

    /**
     * The link buttons' two rules: the rest rule, then the hover and focus rule.
     *
     * @return array [selectors of rest, rest body, selectors of hover, hover body].
     */
    private function rules(): array {
        $this->assertSame(
            1,
            preg_match(
                '~^(' . preg_quote(self::PAGE, '~') . ' \.local-evidencehub-rview \.local-evidencehub-rview-linkbtn,\n[^{]*)'
                    . '\{\n(.*?)\n\}\n\n([^{]*)\{\n(.*?)\n\}\n~ms',
                $this->css(),
                $match
            ),
            'The link buttons\' two rules are the last of styles.css.'
        );
        $split = fn(string $list): array => array_map('trim', explode(",\n", trim($list)));
        return [$split($match[1]), $match[2], $split($match[3]), $match[4]];
    }

    /**
     * Every btn-link the plugin draws is a kind the rule lists.
     *
     * @return void
     */
    public function test_every_link_button_the_plugin_draws_is_in_the_list(): void {
        [$selectors] = $this->rules();
        $root = dirname(__DIR__, 2);
        $found = 0;
        foreach (['templates', 'js/esm/src', 'amd/src', 'classes'] as $dir) {
            $iterator = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($root . '/' . $dir));
            foreach ($iterator as $file) {
                if (!$file->isFile() || !preg_match('~\.(mustache|tsx?|js|php)$~', $file->getFilename())) {
                    continue;
                }
                foreach (file($file->getPathname()) as $number => $line) {
                    if (!preg_match('~class(?:Name)?\s*[=:]\s*["\'][^"\']*\bbtn-link\b~', $line)) {
                        continue;
                    }
                    $found++;
                    $where = substr($file->getPathname(), strlen($root) + 1) . ':' . ($number + 1);
                    $kinds = array_filter(
                        self::covered(),
                        fn(string $marker): bool => str_contains($line, $marker),
                        ARRAY_FILTER_USE_KEY
                    );
                    $this->assertNotEmpty($kinds, "{$where} draws a btn-link the link buttons' rule does not list.");
                    $this->assertContains(reset($kinds), $selectors, "{$where}: its kind's selector is in the rule.");
                }
            }
        }
        $this->assertGreaterThanOrEqual(3, $found, 'Precondition: the scan finds the btn-links the plugin draws today.');
    }

    /**
     * The rule takes the underline off at rest and hovered and changes the ink on hover, and each selector outweighs
     * core's dark-mode underline, read from core's stylesheet, and Bootstrap's .btn-link:hover.
     *
     * @return void
     */
    public function test_the_rule_outweighs_core_and_bootstrap(): void {
        [$rest, $restbody, $hover, $hoverbody] = $this->rules();
        $this->assertSame('text-decoration: none;', trim($restbody));
        $this->assertMatchesRegularExpression(
            '~^    color: var\(--local-evidencehub-accent-hover, var\(--bs-link-hover-color, #[0-9a-f]+\)\);\n'
                . '    text-decoration: none;$~',
            $hoverbody
        );
        $this->assertStringNotContainsString('underline', $restbody . $hoverbody);
        $this->assertSame(count($rest) * 2, count($hover), 'Each selector has its :hover and :focus twin.');

        $cores = $this->cores_dark_underline('#region-main');
        $bootstrap = self::specificity('.btn-link:hover');
        $this->assertSame([0, 2, 0], $bootstrap, 'Bootstrap\'s hover underline of a .btn-link.');
        foreach ($rest as $selector) {
            $this->assertStringStartsWith(self::PAGE . ' ', $selector, 'None of the three renders in a dialogue.');
            $this->assertGreaterThan(0, self::specificity($selector) <=> $cores, "{$selector} outweighs core's underline.");
            $this->assertGreaterThan(
                0,
                self::specificity($selector . ':hover') <=> $bootstrap,
                "{$selector} outweighs the hover."
            );
        }
        $this->assertCount(3, $rest, 'Precondition: the three kinds of link button.');
    }

    /**
     * "Clear all" has no underline at rest or hovered, takes the brand ink on hover, and its twin under the page's two
     * ids outweighs core's dark-mode underline.
     *
     * @return void
     */
    public function test_clear_all_wears_the_designs_skin(): void {
        $css = $this->css();
        $this->assertSame(
            1,
            preg_match('~^\.local-evidencehub-rview \.local-evidencehub-rview-clearall \{\n(.*?)\n\}\n~ms', $css, $rest)
        );
        $this->assertStringContainsString('color: var(--local-evidencehub-ink);', $rest[1]);
        $this->assertStringContainsString('text-decoration: none;', $rest[1]);
        $this->assertStringNotContainsString('underline', $rest[1]);
        $this->assertSame(
            1,
            preg_match('~^\.local-evidencehub-rview \.local-evidencehub-rview-clearall:hover \{\n(.*?)\n\}\n~ms', $css, $hover)
        );
        $this->assertStringContainsString('color: var(--local-evidencehub-brand-ink);', $hover[1]);
        $this->assertStringContainsString('text-decoration: none;', $hover[1]);

        $twin = self::PAGE . ' .local-evidencehub-rview .local-evidencehub-rview-clearall';
        $this->assertSame(
            1,
            preg_match('~^' . preg_quote($twin, '~') . ' \{\n(.*?)\n\}\n~ms', $css, $under),
            'Clear all has its twin under the page\'s two ids.'
        );
        $this->assertSame('text-decoration: none;', trim($under[1]));
        $this->assertSame(
            1,
            preg_match(
                '~^' . preg_quote($twin, '~') . ':hover,\n' . preg_quote($twin, '~') . ':focus \{\n(.*?)\n\}\n~ms',
                $css,
                $twinhover
            )
        );
        $this->assertStringContainsString('color: var(--local-evidencehub-brand-ink);', $twinhover[1]);
        $this->assertStringNotContainsString('underline', $twinhover[1]);
        $cores = $this->cores_dark_underline('#region-main');
        $this->assertGreaterThan(0, self::specificity($twin) <=> $cores, 'The twin outweighs core\'s underline.');
    }

    /**
     * A selector's specificity as [ids, classes, elements]: an attribute and a pseudo-class count as a class, a :not()
     * counts as its argument, and the universal selector and the combinators count nothing.
     *
     * @param string $selector One complex selector, no list.
     * @return int[]
     */
    private static function specificity(string $selector): array {
        $total = [0, 0, 0];
        while (preg_match('~:not\(([^()]*)\)~', $selector, $not)) {
            $inner = self::specificity($not[1]);
            foreach ($inner as $i => $count) {
                $total[$i] += $count;
            }
            $selector = str_replace($not[0], ' ', $selector);
        }
        $selector = (string) preg_replace('~\[[^\]]*\]~', ' .attr ', $selector);
        $total[0] += preg_match_all('~#[\w-]+~', $selector);
        $total[1] += preg_match_all('~\.[\w-]+|:(?!:)[\w-]+~', $selector);
        $total[2] += preg_match_all('/(?:^|[\s>+~])([a-z][\w-]*)/i', $selector);
        return $total;
    }

    /**
     * The weight of core's dark-mode underline of a region's links, read from core's stylesheet in either spelling 5.3
     * has shipped, as the heavier, today's selector weighs. Moodle 5.2 and older have no dark mode: the file is absent
     * and today's weight is the constant.
     *
     * @param string $region The id core's rule names, with its '#'.
     * @return array The three counts of today's selector under that id, ids first: [1, 8, 1].
     */
    private function cores_dark_underline(string $region): array {
        global $CFG;
        $new = 'a:not(.btn:not(.btn-link)):not(.nav-link):not(.dropdown-item):not(.list-group-item):not(.page-link)'
            . ':not(.btn-icon)';
        $path = $CFG->dirroot . '/theme/boost/scss/moodle/dark.scss';
        if (!file_exists($path)) {
            $this->assertLessThan(503, (int) $CFG->branch, 'Only a core without dark mode lacks the stylesheet.');
            return [1, 8, 1];
        }
        $core = (string) file_get_contents($path);
        $old = 'a:not(.btn):not(.nav-link):not(.dropdown-item):not(.list-group-item):not(.page-link)';
        $spelt = [
            $old . " {\n            text-decoration: underline;",
            "a:not(.btn:not(.btn-link)),\n        button.btn-link {\n"
                . "            &:not(.nav-link):not(.dropdown-item):not(.list-group-item):not(.page-link):not(.btn-icon) {\n"
                . "                text-decoration: underline;",
        ];
        $this->assertTrue(
            str_contains($core, $spelt[0]) || str_contains($core, $spelt[1]),
            "Precondition: core's dark-mode underline of links, in one of the two spellings 5.3 has shipped."
        );
        $this->assertStringContainsString("    {$region},\n", $core, "Precondition: core's rule reaches {$region}.");
        $this->assertSame([0, 2, 0], self::specificity(':not(.btn:not(.btn-link))'), 'A nested :not() counts its argument.');
        $cores = self::specificity('[data-bs-theme="dark"] ' . $region . ' ' . $new);
        $this->assertSame([1, 8, 1], $cores, 'The helper reads core\'s weight as a browser does.');
        return $cores;
    }
}
