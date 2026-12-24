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
 * Tests for the hub's list: what it asks the server, in which order, and what it says of a failure.
 *
 * The services are core/ajax's fetchOne, mocked: each request is a promise the test settles when it chooses, so the
 * order of the answers is the test's.
 *
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {act, fireEvent, render, waitFor} from '@testing-library/react';
import {fetchOne} from '@moodle/lms/core/ajax';
import {inspect} from '../../src/hub/amd';
import HubView from '../../src/hub/HubView';
import type {Filter, Preference, RowsAnswer, SummaryAnswer, ViewProps} from '../../src/hub/types';

jest.mock('@moodle/lms/core/ajax', () => ({fetchOne: jest.fn()}));
jest.mock('../../src/hub/amd', () => ({inspect: jest.fn()}));

const fetched = fetchOne as jest.Mock;
const inspected = inspect as jest.Mock;

/** The strings, each its own name; a few carry placeholders. */
const LABELS: Record<string, string> = new Proxy({
    filterchip: '{$a->title}: {$a->value}',
    removefilter: 'Remove filter {$a}',
    showpairsof: '{$a}: show these pairs',
    resize: 'Resize {$a}',
}, {get: (target: Record<string, string>, name: string) => target[name] ?? name});

const PROPS: ViewProps = {
    mount: 'hub',
    contextid: 5,
    templateid: 3,
    reportid: 33,
    perpage: 30,
    perpages: [30, 50],
    searchmin: 2,
    matrixurl: '',
    tableurl: '',
    downloadurl: 'https://example.com/index.php?contextid=5',
    formats: [{value: 'csv', label: 'CSV'}],
    exportform: {action: 'https://example.com/index.php', sesskey: 'x'},
    labels: LABELS,
};

/** The status filter, which the band sets too, and the evidence type's, neither in force. */
const STATUS: Filter = {
    name: 'validity:status',
    title: 'Status',
    type: 'select',
    facet: 'choice',
    options: [{value: '3', label: 'Expired', count: 2}],
    applied: false,
    values: '{}',
};
const TYPE: Filter = {...STATUS, name: 'evidence:type', title: 'Type', options: [{value: '8', label: 'Exam', count: 1}]};

/**
 * A filter as the server answers it once set.
 *
 * @param {object} filter The filter.
 * @param {string} value The option.
 * @returns {object} The filter in force.
 */
const set = (filter: Filter, value: string): Filter => ({...filter, applied: true,
    values: JSON.stringify({[`${filter.name}_operator`]: 1, [`${filter.name}_value`]: value})});

/** The values core stores with both filters set. */
const BOTH = {
    'validity:status_operator': 1, 'validity:status_value': '3',
    'evidence:type_operator': 1, 'evidence:type_value': '8',
};

/** The reader's preference before any choice. */
const DEFAULTS: Preference = {usedefault: true, columns: [], widths: [], suspended: false};

/**
 * A rows answer.
 *
 * @param {Array} names The workers' names, one row each.
 * @param {object} more Fields to replace.
 * @returns {object} The answer.
 */
const rowsAnswer = (names: string[], more: Partial<RowsAnswer> = {}): RowsAnswer => ({
    scope: 'attention',
    search: '',
    sort: '',
    direction: '',
    page: 0,
    perpage: 30,
    total: names.length,
    hidden: 0,
    candecide: true,
    columns: [
        ['worker', true, true], ['competency', true, true], ['status', false, true], ['expiry', false, true],
        ['issuer', false, false],
    ].map(([key, fixed, active]) => ({
        key: key as string,
        title: key as string,
        sortable: true,
        "default": active as boolean,
        active: active as boolean,
        fixed: fixed as boolean,
    })),
    presets: [{name: 'validity', columns: ['status', 'expiry'], active: true}],
    rows: names.map((name, i) => ({
        userid: i + 1,
        competencyid: 9,
        status: 3,
        restricted: false,
        evidenceurl: '',
        inspect: false,
        selectable: true,
        drawertitle: name,
        inspectlabel: '',
        cells: [{key: 'worker', html: name}, {key: 'competency', html: 'Fire'}, {key: 'status', html: 'Expired'}],
    })),
    counted: true,
    filters: [STATUS, TYPE],
    preference: DEFAULTS,
    ...more,
});

const SUMMED: SummaryAnswer = {
    scope: 'attention',
    search: '',
    workers: 2,
    ready: 1,
    rate: 0.5,
    pairs: 4,
    attention: 2,
    expiring: 0,
    distribution: [{status: 3, label: 'Expired pairs', count: 2}],
    worst: [],
    hidden: 0,
};

const ROWS = 'local_evidencehub_report_rows';
const SUMMARY = 'local_evidencehub_report_summary';
const PREFERENCE = 'local_evidencehub_set_report_preference';
const FILTERS = 'core_reportbuilder_set_filters';
const RESET = 'core_reportbuilder_filters_reset';

type Request = {methodname: string, args: Record<string, unknown>, resolve: (value: unknown) => void,
    reject: (error: unknown) => void};

/** Every request made, in order. */
let requests: Request[] = [];

/** The view's root. */
let shell: HTMLElement;

beforeEach(() => {
    document.documentElement.lang = 'en';
    requests = [];
    fetched.mockReset();
    fetched.mockImplementation(({methodname, args}: {methodname: string, args: Record<string, unknown>}) =>
        new Promise((resolve, reject) => {
            requests.push({methodname, args, resolve, reject});
        }));
    window.localStorage.clear();
});

/**
 * The requests made to one service, in order.
 *
 * @param {string} methodname The service.
 * @returns {Array} The requests.
 */
const to = (methodname: string): Request[] => requests.filter((request) => request.methodname === methodname);

/**
 * Answer a request and let the view draw it.
 *
 * @param {object} request The request.
 * @param {*} value The answer.
 * @returns {Promise} Settled once drawn.
 */
const answer = (request: Request, value: unknown): Promise<void> => act(async() => {
    request.resolve(value);
});

/**
 * Fail a request and let the view say so.
 *
 * @param {object} request The request.
 * @returns {Promise} Settled once drawn.
 */
const fail = (request: Request): Promise<void> => act(async() => {
    request.reject(new Error('down'));
});

/**
 * Render the view and answer its first two requests.
 *
 * @param {object} rows The rows.
 * @returns {Promise} Settled once drawn.
 */
const mount = async(rows: RowsAnswer): Promise<void> => {
    shell = render(<HubView {...PROPS} />).container;
    await answer(to(ROWS)[0], rows);
    await answer(to(SUMMARY)[0], SUMMED);
};

/**
 * The element a selector names in the view.
 *
 * @param {string} selector The selector.
 * @returns {HTMLElement} The element.
 */
const at = (selector: string): HTMLElement => shell.querySelector(selector) as HTMLElement;

/**
 * Press the control whose text starts with some words.
 *
 * @param {string} selector What kind of control.
 * @param {string} text How its text starts.
 * @returns {void}
 */
const press = (selector: string, text: string): void => {
    fireEvent.click(Array.from(shell.querySelectorAll(selector))
        .find((element) => (element.textContent || '').startsWith(text)) as HTMLElement);
};

/**
 * A column's box in the Columns menu.
 *
 * @param {string} title The column.
 * @returns {HTMLElement} The box.
 */
const box = (title: string): HTMLElement => Array.from(shell.querySelectorAll<HTMLElement>('[role="menuitemcheckbox"]'))
    .find((element) => element.textContent === title) as HTMLElement;

/**
 * The rows' region.
 *
 * @returns {HTMLElement} The region.
 */
const region = (): HTMLElement => at('[data-region="local-evidencehub-rows"]');

/**
 * The workers listed, in order.
 *
 * @returns {Array} Their names.
 */
const workers = (): string[] => Array.from(shell.querySelectorAll('[data-record]')).map((row) =>
    (['Ana', 'Bia', 'Stale'].find((name) => (row.textContent || '').includes(name)) ?? ''));

/**
 * How many filters the bar shows in force.
 *
 * @returns {number} The chips.
 */
const chips = (): number => shell.querySelectorAll('[aria-label^="Remove filter"]').length;

/**
 * The values a filter write carries.
 *
 * @param {number} n Which write.
 * @returns {object} The values.
 */
const values = (n: number): unknown => JSON.parse(to(FILTERS)[n].args.values as string);

describe('a failed read', () => {
    it('is said with its retry over an empty list, never as "nothing matches"', async() => {
        await mount(rowsAnswer([]));
        // The control: an empty list that was read says so.
        expect(region().querySelector('.local-evidencehub-rview-empty')).not.toBeNull();
        press('[role="radio"]', 'all');
        await fail(to(ROWS)[1]);
        expect(region().querySelector('[role="alert"]')?.textContent).toContain('loaderror');
        expect(region().querySelector('.local-evidencehub-rview-empty')).toBeNull();
        fireEvent.click(region().querySelector('[role="alert"] button') as HTMLElement);
        await answer(to(ROWS)[2], rowsAnswer(['Ana']));
        expect(workers()).toEqual(['Ana']);
        expect(region().querySelector('[role="alert"]')).toBeNull();
    });

    it('is announced by the rows and by the band, before their first answer and after it', async() => {
        shell = render(<HubView {...PROPS} />).container;
        await fail(to(ROWS)[0]);
        await fail(to(SUMMARY)[0]);
        expect(shell.querySelectorAll('[role="alert"]')).toHaveLength(2);
        shell.querySelectorAll('[role="alert"] button').forEach((button) => fireEvent.click(button));
        await answer(to(ROWS)[1], rowsAnswer(['Ana']));
        await answer(to(SUMMARY)[1], SUMMED);
        expect(shell.querySelectorAll('[role="alert"]')).toHaveLength(0);
        press('[role="radio"]', 'all');
        await fail(to(ROWS)[2]);
        await fail(to(SUMMARY)[2]);
        expect(shell.querySelectorAll('[role="alert"]')).toHaveLength(2);
    });
});

describe('the newest choice', () => {
    it('is built on the one before it, whose write is still in flight, and sent after it', async() => {
        await mount(rowsAnswer(['Ana']));
        press('[role="radio"]', 'Expired');
        press('[role="radio"]', 'Exam');
        expect(to(FILTERS)).toHaveLength(1);
        expect(chips()).toBe(2);
        await answer(to(FILTERS)[0], true);
        expect(to(FILTERS)).toHaveLength(2);
        expect(values(1)).toEqual(BOTH);
        // Nothing is read between the two.
        expect(to(ROWS)).toHaveLength(1);
        await answer(to(FILTERS)[1], true);
        expect(to(ROWS)).toHaveLength(2);
        expect(to(SUMMARY)).toHaveLength(2);
    });

    it('from the band keeps the panel\'s, and a removal takes its own filter alone', async() => {
        await mount(rowsAnswer(['Ana']));
        press('[role="radio"]', 'Exam');
        press('.local-evidencehub-rview-hrow', 'Expired pairs');
        fireEvent.click(at('[aria-label="Remove filter Type: Exam"]'));
        await answer(to(FILTERS)[0], true);
        await answer(to(FILTERS)[1], true);
        expect(values(1)).toEqual(BOTH);
        expect(values(2)).toEqual({'validity:status_operator': 1, 'validity:status_value': '3'});
    });

    it('drops a read asked before it, which would draw the filters without it', async() => {
        await mount(rowsAnswer(['Ana']));
        press('[role="radio"]', 'Expired');
        await answer(to(FILTERS)[0], true);
        press('[role="radio"]', 'Exam');
        await answer(to(ROWS)[1], rowsAnswer(['Stale'], {filters: [set(STATUS, '3'), TYPE]}));
        expect(workers()).toEqual(['Ana']);
        expect(chips()).toBe(2);
        await answer(to(FILTERS)[1], true);
        await answer(to(ROWS)[2], rowsAnswer(['Bia'], {filters: [set(STATUS, '3'), set(TYPE, '8')]}));
        expect(workers()).toEqual(['Bia']);
        expect(chips()).toBe(2);
    });

    it('of a column keeps the column and the accounts chosen before it', async() => {
        await mount(rowsAnswer(['Ana']));
        fireEvent.click(box('expiry'));
        press('[role="radio"]', 'includesuspended');
        fireEvent.click(box('issuer'));
        expect(to(PREFERENCE)).toHaveLength(1);
        await answer(to(PREFERENCE)[0], DEFAULTS);
        await answer(to(PREFERENCE)[1], DEFAULTS);
        expect(to(PREFERENCE)[2].args).toMatchObject({usedefault: false, columns: ['status', 'issuer'], suspended: 1});
        expect(to(ROWS)).toHaveLength(1);
        await answer(to(PREFERENCE)[2], DEFAULTS);
        expect(to(ROWS)).toHaveLength(2);
        // The accounts change the band's figures too.
        expect(to(SUMMARY)).toHaveLength(2);
    });

    it('of a column alone reads the rows, not the band, and keeps the selection', async() => {
        await mount(rowsAnswer(['Ana', 'Bia']));
        fireEvent.click(at('tbody input[type="checkbox"]'));
        fireEvent.click(box('issuer'));
        await answer(to(PREFERENCE)[0], DEFAULTS);
        expect(to(ROWS)[1].args).toMatchObject({facets: false});
        expect(to(SUMMARY)).toHaveLength(1);
        await answer(to(ROWS)[1], rowsAnswer(['Ana', 'Bia'], {counted: false}));
        expect((at('tbody input[type="checkbox"]') as HTMLInputElement).checked).toBe(true);
    });

    it('of a column owes the panel\'s counts when it drops the read that asked for them', async() => {
        await mount(rowsAnswer(['Ana']));
        press('[role="radio"]', 'all');
        fireEvent.click(box('issuer'));
        await answer(to(PREFERENCE)[0], DEFAULTS);
        expect(to(ROWS)[2].args).toMatchObject({scope: 'all', facets: true});
        // The band's own read does not depend on the columns: it stands.
        expect(to(SUMMARY)).toHaveLength(2);
    });

    it('of the default columns, then a width, keeps the default columns', async() => {
        await mount(rowsAnswer(['Ana'], {preference: {...DEFAULTS, usedefault: false, columns: ['status']}}));
        fireEvent.click(box('issuer'));
        press('[role="menuitem"]', 'defaultcolumns');
        const handle = at('thead [role="separator"]');
        fireEvent.keyDown(handle, {key: 'ArrowRight'});
        fireEvent.blur(handle);
        await answer(to(PREFERENCE)[0], DEFAULTS);
        await answer(to(PREFERENCE)[1], DEFAULTS);
        const last = to(PREFERENCE)[2].args;
        expect(last.columns).toEqual(['status', 'expiry']);
        expect(last.widths).toHaveLength(1);
    });

    it('is a sort read once, after the write it followed', async() => {
        await mount(rowsAnswer(['Ana']));
        press('[role="radio"]', 'Expired');
        fireEvent.click(at('thead th[data-column="worker"] button'));
        expect(to(ROWS)).toHaveLength(1);
        await answer(to(FILTERS)[0], true);
        expect(to(ROWS)).toHaveLength(2);
        expect(to(ROWS)[1].args).toMatchObject({sort: 'worker'});
    });
});

describe('a failed write', () => {
    it('keeps the choice, and the retry sends it again before it reads', async() => {
        await mount(rowsAnswer(['Ana']));
        press('[role="radio"]', 'Expired');
        await fail(to(FILTERS)[0]);
        expect(region().querySelector('[role="alert"]')).not.toBeNull();
        expect(chips()).toBe(1);
        fireEvent.click(region().querySelector('[role="alert"] button') as HTMLElement);
        expect(to(ROWS)).toHaveLength(1);
        expect(to(FILTERS)).toHaveLength(2);
        expect(to(FILTERS)[1].args).toEqual(to(FILTERS)[0].args);
        await answer(to(FILTERS)[1], true);
        await answer(to(ROWS)[1], rowsAnswer(['Bia'], {filters: [set(STATUS, '3'), TYPE]}));
        expect(workers()).toEqual(['Bia']);
        expect(chips()).toBe(1);
        expect(region().querySelector('[role="alert"]')).toBeNull();
    });

    it('is sent again before the next sort is read, which is read even when it fails again', async() => {
        await mount(rowsAnswer(['Ana']));
        press('[role="radio"]', 'Expired');
        await fail(to(FILTERS)[0]);
        fireEvent.click(at('thead th[data-column="worker"] button'));
        expect(to(FILTERS)).toHaveLength(2);
        expect(to(ROWS)).toHaveLength(1);
        await fail(to(FILTERS)[1]);
        expect(to(ROWS)[1].args).toMatchObject({sort: 'worker'});
        await answer(to(ROWS)[1], rowsAnswer(['Bia']));
        expect(workers()).toEqual(['Bia']);
        expect(chips()).toBe(1);
        expect(region().querySelector('[role="alert"] button')).not.toBeNull();
    });

    it('is never sent after a newer one of its kind, and a retry reads nothing while that one waits', async() => {
        await mount(rowsAnswer(['Ana']));
        press('[role="radio"]', 'all');
        await answer(to(ROWS)[1], rowsAnswer(['Ana']));
        await fail(to(SUMMARY)[1]);
        press('[role="radio"]', 'Expired');
        await fail(to(FILTERS)[0]);
        press('[role="radio"]', 'Exam');
        // The band's own retry is still there while the newer write waits.
        fireEvent.click(at('[data-region="local-evidencehub-band"] [role="alert"] button'));
        expect(to(SUMMARY)).toHaveLength(2);
        expect(to(ROWS)).toHaveLength(2);
        await answer(to(FILTERS)[1], true);
        expect(to(FILTERS)).toHaveLength(2);
        expect(values(1)).toEqual(BOTH);
        expect(to(ROWS)).toHaveLength(3);
        expect(to(SUMMARY)).toHaveLength(3);
    });

    it('of the columns holds back no filter, and is sent again with the widths of now', async() => {
        await mount(rowsAnswer(['Ana']));
        fireEvent.click(box('expiry'));
        press('[role="radio"]', 'Expired');
        await fail(to(PREFERENCE)[0]);
        await answer(to(FILTERS)[0], true);
        await answer(to(ROWS)[1], rowsAnswer(['Bia'], {filters: [set(STATUS, '3'), TYPE]}));
        expect(workers()).toEqual(['Bia']);
        expect(box('expiry').getAttribute('aria-checked')).toBe('false');
        const handle = at('thead [role="separator"]');
        fireEvent.keyDown(handle, {key: 'ArrowRight'});
        fireEvent.blur(handle);
        const saved = to(PREFERENCE)[1].args;
        expect(saved).toMatchObject({columns: ['status']});
        expect(saved.widths).toHaveLength(1);
        await answer(to(PREFERENCE)[1], DEFAULTS);
        fireEvent.click(region().querySelector('[role="alert"] button') as HTMLElement);
        expect(to(PREFERENCE)[2].args).toMatchObject({columns: ['status'], widths: saved.widths});
        expect(to(FILTERS)).toHaveLength(1);
    });

    it('of the accounts keeps the accounts chosen, and its retry reads the band too', async() => {
        await mount(rowsAnswer(['Ana']));
        press('[role="radio"]', 'includesuspended');
        await fail(to(PREFERENCE)[0]);
        fireEvent.click(region().querySelector('[role="alert"] button') as HTMLElement);
        expect(to(PREFERENCE)[1].args).toMatchObject({suspended: 1});
        await answer(to(PREFERENCE)[1], DEFAULTS);
        expect(to(ROWS)).toHaveLength(2);
        expect(to(SUMMARY)).toHaveLength(2);
    });

    it('of "Clear all" still reads the list without the search it cleared', async() => {
        jest.useFakeTimers();
        try {
            await mount(rowsAnswer(['Ana'], {filters: [set(STATUS, '3'), TYPE]}));
            fireEvent.click(at('button[aria-label="search"]'));
            fireEvent.change(at('input[type="search"][aria-label="search"]'), {target: {value: 'Ana'}});
            act(() => {
                jest.advanceTimersByTime(300);
            });
            await answer(to(ROWS)[1], rowsAnswer(['Ana'], {search: 'Ana', filters: [set(STATUS, '3'), TYPE]}));
            // Another text, not sent yet, that must not come back after the clearing.
            fireEvent.change(at('input[type="search"][aria-label="search"]'), {target: {value: 'Anab'}});
            fireEvent.keyDown(at('input[type="search"][aria-label="search"]'), {key: 'Escape'});
            press('button', 'clearall');
            await fail(to(RESET)[0]);
            act(() => {
                jest.advanceTimersByTime(300);
            });
            expect(to(ROWS)).toHaveLength(3);
            expect(to(ROWS)[2].args).toMatchObject({search: ''});
        } finally {
            jest.useRealTimers();
        }
    });
});

/**
 * The heading of the workers' column.
 *
 * @returns {HTMLElement} The heading.
 */
const heading = (): HTMLElement => at('thead th[data-column="worker"]');

/**
 * Press the workers' heading.
 *
 * @returns {void}
 */
const sort = (): void => {
    fireEvent.click(heading().querySelector('button') as HTMLElement);
};

describe('the panel\'s counts', () => {
    it('are asked for again by the sort that drops the read bringing them, and only until they come', async() => {
        await mount(rowsAnswer(['Ana']));
        press('[role="radio"]', 'all');
        sort();
        expect(to(ROWS)[2].args).toMatchObject({scope: 'all', sort: 'worker', facets: true});
        await answer(to(ROWS)[2], rowsAnswer(['Ana'], {filters: [
            {...STATUS, options: [{value: '3', label: 'Expired', count: 7}]}, TYPE,
        ]}));
        expect(shell.textContent).toContain('Expired 7');
        // The control: counted once, a sort alone asks for none.
        sort();
        expect(to(ROWS)[3].args).toMatchObject({facets: false});
    });

    it('are asked for again by the sort pressed after the read bringing them failed', async() => {
        await mount(rowsAnswer(['Ana']));
        press('[role="radio"]', 'all');
        await fail(to(ROWS)[1]);
        sort();
        expect(to(ROWS)[2].args).toMatchObject({scope: 'all', sort: 'worker', facets: true});
    });
});

describe('the sort', () => {
    it('turns round on a second press made before the first is answered, its arrow drawn at each press', async() => {
        await mount(rowsAnswer(['Ana']));
        expect(heading().getAttribute('aria-sort')).toBe('none');
        sort();
        expect(to(ROWS)[1].args).toMatchObject({sort: 'worker', direction: 'asc'});
        expect(heading().getAttribute('aria-sort')).toBe('ascending');
        sort();
        expect(to(ROWS)[2].args).toMatchObject({sort: 'worker', direction: 'desc'});
        expect(heading().getAttribute('aria-sort')).toBe('descending');
    });

    it('turns round on a second press made after the first failed', async() => {
        await mount(rowsAnswer(['Ana']));
        sort();
        await fail(to(ROWS)[1]);
        sort();
        expect(to(ROWS)[2].args).toMatchObject({sort: 'worker', direction: 'desc'});
    });
});

describe('rows that do not follow the filters on show', () => {
    /**
     * The download links offered.
     *
     * @returns {number} How many.
     */
    const downloads = (): number => shell.querySelectorAll('a[href*="download=csv"]').length;

    it('are not downloaded or selected, while the write waits and once it has failed, and the error says why', async() => {
        await mount(rowsAnswer(['Ana', 'Bia']));
        expect(downloads()).toBe(1);
        expect(shell.querySelectorAll('tbody input[type="checkbox"]')).toHaveLength(2);
        press('[role="radio"]', 'Expired');
        expect(downloads()).toBe(0);
        // Its button keeps its place, so the ones beside it do not move under a press, and opens nothing.
        const held = at('button[aria-label="download"]');
        expect(held.getAttribute('aria-disabled')).toBe('true');
        fireEvent.click(held);
        expect(held.getAttribute('aria-expanded')).toBe('false');
        fireEvent.click(at('tbody input[type="checkbox"]'));
        expect(at('[data-region="local-evidencehub-dock"]')).toBeNull();
        await fail(to(FILTERS)[0]);
        expect(downloads()).toBe(0);
        expect(shell.querySelectorAll('tbody input[type="checkbox"]')).toHaveLength(0);
        expect((at('thead input[type="checkbox"]') as HTMLInputElement).disabled).toBe(true);
        expect(at('[data-region="local-evidencehub-dock"]')).toBeNull();
        expect(region().querySelector('[role="alert"]')?.textContent).toContain('saveerror');
        // Read all the same, without the filter: still not what the chips say.
        sort();
        await fail(to(FILTERS)[1]);
        await answer(to(ROWS)[1], rowsAnswer(['Ana', 'Bia']));
        expect(chips()).toBe(1);
        expect(downloads()).toBe(0);
        fireEvent.click(region().querySelector('[role="alert"] button') as HTMLElement);
        await answer(to(FILTERS)[2], true);
        await answer(to(ROWS)[2], rowsAnswer(['Ana'], {filters: [set(STATUS, '3'), TYPE]}));
        expect(downloads()).toBe(1);
        expect(shell.querySelectorAll('tbody input[type="checkbox"]')).toHaveLength(1);
    });

    it('are not selected either once the filter is stored and its rows have not come, or could not be read', async() => {
        await mount(rowsAnswer(['Ana', 'Bia']));
        press('[role="radio"]', 'Expired');
        await answer(to(FILTERS)[0], true);
        fireEvent.click(at('thead input[type="checkbox"]'));
        expect(at('[data-region="local-evidencehub-dock"]')).toBeNull();
        await fail(to(ROWS)[1]);
        expect(shell.querySelectorAll('tbody input[type="checkbox"]')).toHaveLength(0);
        expect((at('thead input[type="checkbox"]') as HTMLInputElement).disabled).toBe(true);
        expect(at('[data-region="local-evidencehub-dock"]')).toBeNull();
        // The server holds the filter by now, so the download is right.
        expect(downloads()).toBe(1);
        fireEvent.click(region().querySelector('[role="alert"] button') as HTMLElement);
        await answer(to(ROWS)[2], rowsAnswer(['Ana'], {filters: [set(STATUS, '3'), TYPE]}));
        // What was ticked meanwhile counts now, on the one row that is among the right ones.
        expect(shell.querySelectorAll('tbody input[type="checkbox"]:checked')).toHaveLength(1);
        expect(at('[data-region="local-evidencehub-dock"]')).not.toBeNull();
    });

    it('are downloaded in the order the heading shows', async() => {
        await mount(rowsAnswer(['Ana']));
        sort();
        await fail(to(ROWS)[1]);
        const link = at('a[href*="download=csv"]').getAttribute('href') ?? '';
        expect(link).toContain('dir=asc');
        expect(at('th[aria-sort="ascending"]')).not.toBeNull();
    });

    it('are those of a failed accounts choice too, not those of a failed column', async() => {
        await mount(rowsAnswer(['Ana']));
        fireEvent.click(box('issuer'));
        await fail(to(PREFERENCE)[0]);
        expect(region().querySelector('[role="alert"]')?.textContent).toContain('saveerror');
        expect(downloads()).toBe(1);
        press('[role="radio"]', 'includesuspended');
        await fail(to(PREFERENCE)[1]);
        expect(downloads()).toBe(0);
    });

    it('are said to be unread, not unsaved, when only the read failed', async() => {
        await mount(rowsAnswer(['Ana']));
        sort();
        await fail(to(ROWS)[1]);
        expect(region().querySelector('[role="alert"]')?.textContent).toContain('loaderror');
        expect(downloads()).toBe(1);
    });
});

describe('a retry', () => {
    it('takes the error away as it starts, so a second failure is announced, and never says "nothing matches"', async() => {
        await mount(rowsAnswer([]));
        press('[role="radio"]', 'all');
        await fail(to(ROWS)[1]);
        await fail(to(SUMMARY)[1]);
        const retries = shell.querySelectorAll<HTMLElement>('[role="alert"] button');
        expect(retries).toHaveLength(2);
        retries.forEach((button) => fireEvent.click(button));
        expect(shell.querySelectorAll('[role="alert"]')).toHaveLength(0);
        expect(region().querySelector('.local-evidencehub-rview-empty')).toBeNull();
        await fail(to(ROWS)[2]);
        await fail(to(SUMMARY)[2]);
        expect(shell.querySelectorAll('[role="alert"]')).toHaveLength(2);
    });

    it('of a write takes the error away as it starts', async() => {
        await mount(rowsAnswer([]));
        press('[role="radio"]', 'Expired');
        await fail(to(FILTERS)[0]);
        fireEvent.click(region().querySelector('[role="alert"] button') as HTMLElement);
        expect(region().querySelector('[role="alert"]')).toBeNull();
        expect(region().querySelector('.local-evidencehub-rview-empty')).toBeNull();
        await fail(to(FILTERS)[1]);
        expect(region().querySelector('[role="alert"]')).not.toBeNull();
    });

    it('leaves the focus on the region whose error it takes away', async() => {
        shell = render(<HubView {...PROPS} />).container;
        await fail(to(ROWS)[0]);
        await fail(to(SUMMARY)[0]);
        const band = at('[data-region="local-evidencehub-band"]');
        const retries = Array.from(shell.querySelectorAll<HTMLElement>('[role="alert"] button'));
        for (const [button, place] of [[retries[0], band], [retries[1], region()]]) {
            act(() => button.focus());
            fireEvent.click(button);
            expect(button.isConnected).toBe(false);
            expect(document.activeElement).toBe(place);
        }
    });
});

it('empties the selection when a filter lists another set of rows', async() => {
    await mount(rowsAnswer(['Ana', 'Bia']));
    fireEvent.click(at('tbody input[type="checkbox"]'));
    press('[role="radio"]', 'Expired');
    fireEvent.click(at('tbody input[type="checkbox"]'));
    await answer(to(FILTERS)[0], true);
    await answer(to(ROWS)[1], rowsAnswer(['Ana', 'Bia'], {filters: [set(STATUS, '3'), TYPE]}));
    await waitFor(() => expect((at('tbody input[type="checkbox"]') as HTMLInputElement).checked).toBe(false));
});

describe('a pair changed in its drawer', () => {
    /** Two pairs the reader may inspect. */
    const inspectable = (names: string[]): RowsAnswer => {
        const rows = rowsAnswer(names, {page: 1, total: 32});
        return {...rows, rows: rows.rows.map((row, i) => ({...row, userid: names[i] === 'Ana' ? 1 : 2, inspect: true}))};
    };

    /**
     * Open the drawer of a row, and save its form as amd/src/drawer.js does: the focus given back, then the callback.
     *
     * @param {number} n Which row.
     * @returns {HTMLElement} Its button.
     */
    const save = (n: number): HTMLElement => {
        const button = Array.from(shell.querySelectorAll<HTMLElement>('[data-record] button'))
            .filter((element) => element.textContent === 'inspect')[n];
        fireEvent.click(button);
        act(() => {
            button.focus();
            inspected.mock.calls[inspected.mock.calls.length - 1][3]();
        });
        return button;
    };

    beforeEach(() => inspected.mockResolvedValue(undefined));

    it('is read again where the reader is: scope, sort, page and selection', async() => {
        await mount(inspectable(['Ana', 'Bia']));
        press('[role="radio"]', 'all');
        await answer(to(ROWS)[1], inspectable(['Ana', 'Bia']));
        await answer(to(SUMMARY)[1], SUMMED);
        press('th button', 'expiry');
        await answer(to(ROWS)[2], inspectable(['Ana', 'Bia']));
        fireEvent.click(at('tbody input[type="checkbox"]'));
        const button = save(0);
        const asked = to(ROWS)[3].args;
        expect(asked).toMatchObject({scope: 'all', sort: 'expiry', page: 1, facets: true});
        expect(to(SUMMARY)).toHaveLength(3);
        await answer(to(ROWS)[3], inspectable(['Ana', 'Bia']));
        expect((at('tbody input[type="checkbox"]') as HTMLInputElement).checked).toBe(true);
        expect(document.activeElement).toBe(button);
    });

    it('leaves the focus in the list when the pair is no longer in it', async() => {
        await mount(inspectable(['Ana', 'Bia']));
        const button = save(0);
        await answer(to(ROWS)[1], inspectable(['Bia']));
        expect(button.isConnected).toBe(false);
        expect(document.activeElement).toBe(region());
    });
});

it('keeps Previous, Next and Export in the focus order once they can do nothing', async() => {
    await mount(rowsAnswer(['Ana'], {page: 0, total: 60}));
    const step = (text: string): HTMLButtonElement => Array.from(shell.querySelectorAll<HTMLButtonElement>('nav button'))
        .find((element) => element.textContent === text) as HTMLButtonElement;
    const next = step('next');
    expect(next.getAttribute('aria-disabled')).toBeNull();
    expect(step('previous').getAttribute('aria-disabled')).toBe('true');
    fireEvent.click(step('previous'));
    expect(to(ROWS)).toHaveLength(1);
    act(() => next.focus());
    fireEvent.click(next);
    expect([next.getAttribute('aria-disabled'), next.disabled]).toEqual(['true', false]);
    expect(document.activeElement).toBe(next);
    fireEvent.click(next);
    expect(to(ROWS)).toHaveLength(2);
    await answer(to(ROWS)[1], rowsAnswer(['Ana'], {page: 1, total: 60}));

    const submit = jest.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(() => undefined);
    fireEvent.click(at('tbody input[type="checkbox"]'));
    const dock = at('[data-region="local-evidencehub-dock"] button') as HTMLButtonElement;
    fireEvent.click(dock);
    fireEvent.click(dock);
    expect([dock.getAttribute('aria-disabled'), dock.disabled]).toEqual(['true', false]);
    expect(submit).toHaveBeenCalledTimes(1);
    submit.mockRestore();
});

it('gives the full label of a line of the band in its title', async() => {
    shell = render(<HubView {...PROPS} />).container;
    await answer(to(ROWS)[0], rowsAnswer(['Ana']));
    const name = 'NR-10 Basic electrical safety: high voltage';
    await answer(to(SUMMARY)[0], {...SUMMED, worst: [{competencyid: 9, name, count: 2}]});
    const titles = Array.from(shell.querySelectorAll('.local-evidencehub-rview-hrow')).map((line) => line.getAttribute('title'));
    expect(titles).toEqual(['Expired pairs: show these pairs', `${name}: show these pairs`]);
});
