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
 * The hub's bar: what the report's filters, columns, views and formats become on it, and what a press asks for.
 *
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {render, screen, within} from '@testing-library/react';
import {Bar} from '../../src/hub/Bar';
import {COHORT_FILTER} from '../../src/hub/filters';
import type {Column, Filter, SummaryAnswer} from '../../src/hub/types';
import {assets, chips, named, press} from '../barpage';

/**
 * A filter of the report.
 *
 * @param {string} name Its name.
 * @param {object} stored What core stores for it; none when it is not in force.
 * @param {number} length How many options it has; 0 for one set in core's table view.
 * @returns {object} The filter, as the rows answer carries it.
 */
const filter = (name: string, stored: Record<string, unknown> = {}, length = 2): Filter => ({
    name,
    title: `${name} title`,
    type: 'select',
    facet: length === 0 ? '' : 'choice',
    options: Array.from({length}, (_, place) => ({value: `${place + 1}`, label: `Option ${place + 1}`, count: place + 4})),
    applied: Object.keys(stored).length > 0,
    values: JSON.stringify(Object.fromEntries(Object.entries(stored).map(([key, value]) => [`${name}_${key}`, value]))),
});

const STATUS = filter('status', {operator: 1, value: 1});
const NAME = filter('worker', {operator: 2, value: 'Ana'}, 0);

const column = (key: string, active: boolean, fixed = false): Column =>
    ({key, title: key, sortable: true, "default": active, active, fixed});

const calls = {
    onScope: jest.fn(), onSearch: jest.fn(), onFilter: jest.fn(), onRemoveFilter: jest.fn(), onClearFilters: jest.fn(),
    onClearAll: jest.fn(), onAccounts: jest.fn(), onColumn: jest.fn(), onPreset: jest.fn(), onDefaultColumns: jest.fn(),
    onResetWidths: jest.fn(), onView: jest.fn(),
};

const given = {
    labels: named(), assets, narrow: false, scope: 'attention' as const, summary: {attention: 2, pairs: 9} as SummaryAnswer,
    total: 2, filters: [STATUS], columns: [column('worker', true, true), column('issuer', false), column('type', true)],
    presets: [{name: 'validity', columns: ['type'], active: true}, {name: 'evidence', columns: ['issuer'], active: false}],
    usedefault: true, haswidths: false, suspended: false, view: 'auto' as const, search: '', searchmin: 2, searching: false,
    matrixurl: '#matrix', tableurl: '#table', downloadurl: '/index.php?contextid=5', formats: [{value: 'csv', label: 'CSV'}],
    appliedsearch: '', sort: '', direction: '' as const, downloadable: true, downloadheld: false, ...calls,
};

beforeEach(() => jest.clearAllMocks());

describe('the filters', () => {
    it.each([
        ['its chip', (): void => press('button', 'Remove filter status title: Option 1')],
        ['"Any" in the panel', (): void => press('radio', 'any')],
    ])('says a facet by its option, and takes it whole away with %s', (_, release) => {
        render(<Bar {...given} />);
        expect(chips()).toEqual(['status title: Option 1']);
        press('button', 'filters 1');
        release();
        expect(calls.onRemoveFilter.mock.calls).toEqual([[STATUS]]);
        expect(calls.onFilter).not.toHaveBeenCalled();
    });

    it('asks for the one facet whose option was pressed', () => {
        const type = filter('type');
        render(<Bar {...given} filters={[STATUS, type]} />);
        press('button', 'filters 1');
        within(screen.getByRole('radiogroup', {name: 'type title'})).getByRole('radio', {name: 'Option 2 5'}).click();
        expect(calls.onFilter.mock.calls).toEqual([[type, '2']]);
    });

    it('says one set in the table view by its title, removes it whole, and links that view under the facets', () => {
        const {rerender} = render(<Bar {...given} />);
        press('button', 'filters 1');
        expect(screen.queryByRole('link', {name: 'morefilters'})).toBeNull();
        rerender(<Bar {...given} filters={[STATUS, NAME]} />);
        expect(chips()).toEqual(['status title: Option 1', 'worker title']);
        expect(screen.getByRole('link', {name: 'morefilters'})).toHaveAttribute('href', '#table');
        press('button', 'Remove filter worker title');
        expect(calls.onRemoveFilter.mock.calls).toEqual([[NAME]]);
    });

    it.each([
        ['another operator', {operator: 2, value: 1}],
        ['an option that is gone', {operator: 1, value: 77}],
    ])('never says %s as if it were an option on offer', (_, stored) => {
        const odd = filter('status', stored);
        render(<Bar {...given} filters={[odd]} />);
        expect(chips()).toEqual(['status title']);
        press('button', 'filters 1');
        expect(screen.getByRole('radio', {name: 'Option 1 4'})).not.toBeChecked();
        press('button', 'Remove filter status title');
        expect(calls.onRemoveFilter.mock.calls).toEqual([[odd]]);
    });

    it('searches a long facet, the cohorts by their own words', () => {
        render(<Bar {...given} filters={[filter(COHORT_FILTER, {}, 9), filter('type', {}, 9)]} />);
        press('button', 'filters');
        expect(screen.getByRole('searchbox', {name: 'searchcohorts'})).toBeVisible();
        expect(screen.getByRole('searchbox', {name: 'searchoptions'})).toBeVisible();
    });

    it('draws no count for an option the server did not count', () => {
        const type = filter('type');
        render(<Bar {...given} filters={[{...type, options: type.options.map((option) => ({...option, count: -1}))}]} />);
        press('button', 'filters');
        expect(screen.getByRole('radio', {name: 'Option 1'})).toBeVisible();
    });
});

it('keeps the accounts apart from the filters: no chip, no count, and one write per change', () => {
    render(<Bar {...given} filters={[]} suspended />);
    expect(chips()).toEqual([]);
    press('button', 'filters');
    const accounts = within(screen.getByRole('radiogroup', {name: 'accounts'}));
    expect(accounts.getByRole('radio', {name: 'includesuspended'})).toBeChecked();
    accounts.getByRole('radio', {name: 'includesuspended'}).click();
    expect(calls.onAccounts).not.toHaveBeenCalled();
    accounts.getByRole('radio', {name: 'activeonly'}).click();
    expect(calls.onAccounts.mock.calls).toEqual([[false]]);
});

it('counts the scope from the summary, and not before it', () => {
    const {rerender} = render(<Bar {...given} summary={null} />);
    expect(screen.getByRole('radio', {name: 'attention'})).toBeChecked();
    rerender(<Bar {...given} />);
    press('radio', 'all 9');
    expect(calls.onScope.mock.calls).toEqual([['all']]);
});

it('turns on the one column pressed, and hands over a set', () => {
    render(<Bar {...given} />);
    press('button', 'columns');
    press('menuitemcheckbox', 'issuer');
    expect(calls.onColumn.mock.calls).toEqual([['issuer', true]]);
    press('menuitemcheckbox', 'presetevidence');
    expect(calls.onPreset.mock.calls).toEqual([[given.presets[1]]]);
});

it('leads from View to the matrix in the scope in force, then to the table view', () => {
    const {rerender} = render(<Bar {...given} />);
    press('button', 'view');
    const links = (): (string | null)[] => screen.getAllByRole('menuitem').map((link) => link.getAttribute('href'));
    expect(links()).toEqual(['#matrix', '#table']);
    rerender(<Bar {...given} scope="all" />);
    expect(links()).toEqual(['#matrix&scope=all', '#table']);
    rerender(<Bar {...given} matrixurl="" />);
    expect(links()).toEqual(['#table']);
    press('menuitemradio', 'cards');
    expect(calls.onView.mock.calls).toEqual([['cards']]);
});

describe('Download', () => {
    it('hands the file the rows in view: the scope, the search and the sort in force', () => {
        render(<Bar {...given} scope="all" search="Ana B" appliedsearch="Ana" sort="expiry" direction="desc" />);
        press('button', 'download');
        const url = new URL((screen.getByRole('menuitem', {name: 'CSV'}) as HTMLAnchorElement).href);
        expect(Object.fromEntries(url.searchParams)).toEqual(
            {contextid: '5', scope: 'all', search: 'Ana', sort: 'expiry', dir: 'desc', download: 'csv'}
        );
    });

    it('is held, in its place, while the file would be of other rows', () => {
        render(<Bar {...given} downloadheld />);
        expect(screen.getByRole('button', {name: 'download'})).toHaveAttribute('aria-disabled', 'true');
        press('button', 'download');
        expect(screen.queryByRole('menuitem', {name: 'CSV'})).toBeNull();
    });

    it.each([
        ['no row', {downloadable: false}], ['no address', {downloadurl: ''}], ['no format', {formats: []}],
    ])('is not drawn with %s, held or not', (_, without) => {
        const {rerender} = render(<Bar {...given} {...without} />);
        expect(screen.queryByRole('button', {name: 'download'})).toBeNull();
        rerender(<Bar {...given} {...without} downloadheld />);
        expect(screen.queryByRole('button', {name: 'download'})).toBeNull();
    });
});
