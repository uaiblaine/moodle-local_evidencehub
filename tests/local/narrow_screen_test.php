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
 * Tests for what keeps the plugin's pages inside a narrow screen.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace local_evidencehub\local;

use PHPUnit\Framework\Attributes\CoversNothing;

/**
 * Every table a template draws scrolls inside a box of its own, the list never touches the filter bar over it, and a
 * heading of the matrix keeps a word of ordinary length whole. The rules are read from the templates and styles.css:
 * PHPUnit draws no page.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversNothing]
final class narrow_screen_test extends \advanced_testcase {
    /** @var string What holds a table: Bootstrap's scrolling box, positioned so it clips the visually hidden texts too. */
    private const BOX = '<div class="table-responsive position-relative">';

    /** @var string The matrix's own box, whose rule is in styles.css. */
    private const MATRIXBOX = '<div class="local-evidencehub-matrix-scroll">';

    /**
     * The declarations of a rule of styles.css, found by its whole selector.
     *
     * @param string $selector The selector.
     * @return array property => value.
     */
    private function rule(string $selector): array {
        $css = (string) file_get_contents(dirname(__DIR__, 2) . '/styles.css');
        $found = preg_match('~^' . preg_quote($selector, '~') . ' \{\n(.*?)\n\}~ms', $css, $match);
        $this->assertSame(1, $found, "styles.css has the rule {$selector}.");
        preg_match_all('~^\s*([\w-]+): ([^;]+);~m', $match[1], $declarations);
        return array_combine($declarations[1], $declarations[2]);
    }

    /**
     * Every table of a page's template stands in a scrolling box. The inspection drawer's stands in the dialogue's
     * body, which scrolls by itself.
     *
     * @return void
     */
    public function test_every_table_scrolls_inside_its_own_box(): void {
        $tables = 0;
        foreach (glob(dirname(__DIR__, 2) . '/templates/*.mustache') as $file) {
            $name = basename($file, '.mustache');
            $lines = array_map('trim', file($file));
            foreach (preg_grep('~^<table\b~', $lines) as $number => $line) {
                if ($name === 'pair_drawer') {
                    continue;
                }
                $tables++;
                $box = $name === 'hub_matrix' ? self::MATRIXBOX : self::BOX;
                $this->assertSame($box, $lines[$number - 1], "{$name}: the table is in a scrolling box.");
            }
        }
        $this->assertGreaterThanOrEqual(5, $tables, 'Precondition: the scan finds the tables the templates draw today.');

        $matrix = $this->rule('.local-evidencehub-hub .local-evidencehub-matrix-scroll');
        $this->assertSame('auto', $matrix['overflow-x'] ?? '');
        $this->assertSame('relative', $matrix['position'] ?? '', 'The box clips the cells\' visually hidden texts.');
    }

    /**
     * The list keeps its distance from the filter bar, or from the chips under it, at every width.
     *
     * @return void
     */
    public function test_the_list_keeps_its_distance_from_the_bar(): void {
        $bar = $this->rule('.local-evidencehub-kit-bar');
        $this->assertSame([], preg_grep('/^margin/', array_keys($bar)), 'the premise: the bar brings no margin of its own');
        $list = $this->rule('.local-evidencehub-rview [data-region="local-evidencehub-rows"]');
        $this->assertSame('0.75rem', $list['margin-top'] ?? null);
    }

    /**
     * The heading of a matrix column has room for "Occupational", 5.4rem wide in the heading's bold type.
     *
     * @return void
     */
    public function test_a_matrix_heading_keeps_an_ordinary_word_whole(): void {
        $view = $this->rule('.local-evidencehub-hub .local-evidencehub-matrix-view');
        $heading = $this->rule('.local-evidencehub-hub .local-evidencehub-matrix .local-evidencehub-matrix-competency');
        $this->assertSame('var(--local-evidencehub-matrix-cell)', $heading['width'] ?? '');
        $this->assertStringEndsWith('rem', $heading['padding-inline'] ?? '');
        $room = (float) $view['--local-evidencehub-matrix-cell'] - 2 * (float) $heading['padding-inline'];
        $this->assertGreaterThanOrEqual(5.75, $room);
    }
}
