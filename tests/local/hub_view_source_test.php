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
 * Tests for the hub's list in React, read from its sources: the reader's newest choice and what a failure says.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace local_evidencehub\local;

use PHPUnit\Framework\Attributes\CoversNothing;

/**
 * The hub's list keeps the reader's newest choice, sends a failed one again and says what failed.
 *
 * Core's store of filter values is replaced whole, so a filter built on the last answer, or a write that lands after
 * a newer one, drops the choice before it without a word. The behaviour is Jest's
 * (js/esm/tests/hub/HubView.test.tsx); this holds the sources where Jest does not run.
 *
 * @package    local_evidencehub
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversNothing]
final class hub_view_source_test extends \basic_testcase {
    /**
     * A source of the React client.
     *
     * @param string $path The file under js/esm/src.
     * @return string Its text.
     */
    private function source(string $path): string {
        $file = dirname(__DIR__, 2) . '/js/esm/src/' . $path;
        $this->assertFileExists($file);

        return (string) file_get_contents($file);
    }

    /**
     * A failure is said before the empty state, which would answer for criteria nobody read, and is announced.
     *
     * Changes that must make it fail: a failed read over an empty list reading "nothing matches"; an error with no
     * role, which a screen reader never hears.
     *
     * @return void
     */
    public function test_a_failure_comes_before_the_empty_state(): void {
        $rows = $this->source('datareport/Rows.tsx');
        $failure = strpos($rows, 'if (error && (!loaded || total === 0)) {');
        $this->assertNotFalse($failure);
        $this->assertGreaterThan($failure, strpos($rows, 'if (total === 0) {'));
        foreach (['datareport/Rows.tsx' => 1, 'hub/Band.tsx' => 2] as $path => $times) {
            $source = $this->source($path);
            $this->assertSame($times, substr_count($source, 'rview-error"'), $path);
            $this->assertSame($times, substr_count($source, 'rview-error" role="alert"'), $path);
        }
    }

    /**
     * A second choice is built on the first, sent after it, and nothing is read or drawn in between.
     *
     * Changes that must make it fail: a choice built on the last answer; two writes in flight at once; a read asked
     * before the choice drawn after it; a read that does not wait for the writes.
     *
     * @return void
     */
    public function test_a_second_choice_keeps_the_first(): void {
        $view = $this->source('hub/HubView.tsx');
        $this->assertSame(2, substr_count($view, 'withChoice(wanted.current ?? filters, filter, value)'));
        $this->assertSame(2, substr_count($view, 'withChoice(wanted.current'), 'The band and the panel alone set one.');
        $this->assertStringContainsString('storeFilters(without(wanted.current ?? filters, filter))', $view);
        $this->assertStringContainsString('queued.current === 0 ? write() : queue.current.then(write)', $view);
        $this->assertMatchesRegularExpression(
            '~rowsseq\.current \+= 1;\s*if \(another\) \{.*?bandseq\.current \+= 1;\s*\}\s*inTurn\(write\)~s',
            $view
        );
        $this->assertMatchesRegularExpression(
            '~if \(writes\.current > 0\) \{\s*owe\(what\);\s*return;\s*\}\s*' .
                'if \(resend\(what\)\) \{\s*return;\s*\}\s*loadRows\(~',
            $view,
            'A read waits for the writes, and for the one that failed.'
        );
    }

    /**
     * A failed write stays pending by kind: its choice is kept, only the newest of a kind is sent again, a retry reads
     * nothing while a write waits, and what is sent carries the widths of now.
     *
     * @return void
     */
    public function test_a_failed_write_stays_pending_by_kind(): void {
        $view = $this->source('hub/HubView.tsx');
        $this->assertMatchesRegularExpression(
            '~if \(newest\.current\[key\] === again\) \{\s*failed\.current\[key\] = again;~',
            $view
        );
        $this->assertStringContainsString('if (!failed.current[FILTERS]) {', $view);
        $this->assertStringContainsString('if (!failed.current[PREFERENCE]) {', $view);
        $this->assertStringContainsString('gridOf(standard, keys, widthsnow.current)', $view);
        $this->assertMatchesRegularExpression(
            '~if \(writes\.current > 0\) \{\s*owe\(what\);\s*return;\s*\}\s*if \(what\.rows\) \{~',
            $view
        );
    }

    /**
     * The panel's counts stay owed until an answer brings them, whichever read asks.
     *
     * @return void
     */
    public function test_the_counts_stay_owed_until_they_come(): void {
        $view = $this->source('hub/HubView.tsx');
        $this->assertStringContainsString('countsowed.current = countsowed.current || facets;', $view);
        $this->assertStringContainsString('getRows(target, what, countsowed.current)', $view);
        $this->assertSame(1, substr_count($view, 'countsowed.current = false;'));
        $this->assertMatchesRegularExpression('~if \(answer\.counted\) \{\s*countsowed\.current = false;~', $view);
    }

    /**
     * A sort turns round the order asked for, not the one last answered, and its arrow shows what was asked.
     *
     * @return void
     */
    public function test_a_sort_turns_round_the_order_asked_for(): void {
        $view = $this->source('hub/HubView.tsx');
        $this->assertStringContainsString(
            "query.current.sort === key && query.current.direction === 'asc' ? 'desc' : 'asc'",
            $view
        );
        $this->assertMatchesRegularExpression('~sort=\{current\.sort\}\s*direction=\{current\.direction\}~', $view);
    }

    /**
     * Rows that do not follow the filters or the accounts on show are neither downloaded nor selected, while the write
     * waits and once it has failed.
     *
     * @return void
     */
    public function test_rows_of_other_filters_are_not_taken(): void {
        $view = $this->source('hub/HubView.tsx');
        $this->assertStringContainsString('downloadheld={bandwriting || misfit}', $view);
        // Held in its place, and with no link to press.
        $bar = $this->source('hub/Bar.tsx');
        $this->assertStringContainsString('downloads={props.downloadheld ? [] : downloads}', $bar);
        $this->assertStringContainsString('downloadsHeld={props.downloadheld && downloads.length > 0}', $bar);
        $this->assertStringContainsString('const others = misfit || (outdated && rowserror);', $view);
        $this->assertStringContainsString('list.filter((row) => others || !row.selectable)', $view);
        $this->assertStringContainsString('!bandwriting && !outdated && selected.has(row.id)', $view);
        $this->assertStringContainsString('problem: unsaved ? labels.saveerror : labels.loaderror,', $view);
    }

    /**
     * The report's HTML is written by one component, drawn anew only when it changes: React writes it again at every
     * render otherwise, and a row's link replaced between a press and its release loses its click.
     *
     * @return void
     */
    public function test_the_reports_html_is_written_once(): void {
        $root = dirname(__DIR__, 2) . '/js/esm/src/';
        $users = [];
        foreach (new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($root, \FilesystemIterator::SKIP_DOTS)) as $file) {
            if (str_contains((string) file_get_contents($file->getPathname()), 'dangerouslySetInnerHTML=')) {
                $users[] = substr($file->getPathname(), strlen($root));
            }
        }
        sort($users);
        // The other is the filter bar kit's, for the icons its assets rendered: it remembers its markup too.
        $this->assertSame(['datareport/cells.tsx', 'dimensionskit/Icon.tsx'], $users);
        $this->assertStringContainsString("\nexport const Html = memo(Drawn);\n", (string) file_get_contents($root . $users[0]));
    }

    /**
     * A form saved in the drawer reads the list again where the reader is; the matrix, whose place is in its address,
     * reloads the page.
     *
     * Changes that must make it fail: a drawer that reloads whatever opened it; a list that does not say how it is read
     * again, or reads the rows without the band and the counts.
     *
     * @return void
     */
    public function test_a_saved_form_reads_the_list_in_place(): void {
        $drawer = (string) file_get_contents(dirname(__DIR__, 2) . '/amd/src/drawer.js');
        $this->assertMatchesRegularExpression(
            '~if \(drawer\.onSaved\) \{.*?drawer\.destroy\(\);\s*drawer\.onSaved\(\);.*?return saved;\s*\}'
                . '.*?window\.location\.reload\(\);~s',
            $drawer
        );
        $this->assertStringContainsString(
            'drawer.open(button, contextid, templateid, onSaved)',
            $this->source('hub/amd.ts')
        );
        $view = $this->source('hub/HubView.tsx');
        $this->assertMatchesRegularExpression(
            '~changed\.current = button;\s*readAgain\.current\(EVERYTHING\);~',
            $view
        );
        $this->assertStringContainsString('readAgain.current = retry;', $view);
        $this->assertStringContainsString(
            'openDrawer(button, parseInt(region.dataset.contextid, 10), parseInt(region.dataset.templateid, 10))',
            (string) file_get_contents(dirname(__DIR__, 2) . '/amd/src/hub_page.js')
        );
    }

    /**
     * A button that says it can do nothing now keeps the focus the press left on it: none is disabled.
     *
     * @return void
     */
    public function test_a_pressed_button_is_never_disabled(): void {
        $pager = $this->source('datareport/Pager.tsx');
        $this->assertStringContainsString('aria-disabled={off || undefined} onClick={off ? undefined : ', $pager);
        $this->assertDoesNotMatchRegularExpression('~\sdisabled=~', $pager);
        $dock = $this->source('hub/Dock.tsx');
        $this->assertStringContainsString('aria-disabled={posting || undefined}', $dock);
        $this->assertStringContainsString('onClick={posting ? undefined : onExport}', $dock);
        $this->assertDoesNotMatchRegularExpression('~\sdisabled=~', $dock);
    }

    /**
     * The matrix lets one export out of a double click, without disabling the button whose value the form posts.
     *
     * @return void
     */
    public function test_the_matrix_exports_once_a_double_click(): void {
        $script = (string) file_get_contents(dirname(__DIR__, 2) . '/amd/src/hub_page.js');
        $this->assertStringContainsString('region.querySelectorAll(EXPORTFORM).forEach(guardExport);', $script);
        $this->assertMatchesRegularExpression(
            '~if \(posted !== null && now - posted < POST_GUARD\) \{\s*event\.preventDefault\(\);\s*return;~',
            $script
        );
        $this->assertStringNotContainsString('.disabled', $script);
        $template = (string) file_get_contents(dirname(__DIR__, 2) . '/templates/hub_matrix.mustache');
        $this->assertStringContainsString('class="local-evidencehub-matrix-form"', $template);
    }

    /**
     * A band's line, cut when it is long, gives its label in full in its title.
     *
     * @return void
     */
    public function test_a_cut_line_of_the_band_says_its_name(): void {
        $band = $this->source('hub/Band.tsx');
        $this->assertStringContainsString('title={fill(labels.showpairsof, entry.label)}', $band);
        $this->assertStringContainsString('title={fill(labels.showpairsof, entry.name)}', $band);
    }
}
