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
 * The evidence hub's list of pairs, drawn in React (stage E3 of docs/design/data-report-study.md).
 *
 * index.php renders the shell (local_evidencehub\output\hub_report_view) with configuration and strings;
 * the rows and the figures come from the plugin's web services, which read the system report hub_pairs
 * headlessly, so access, the reader's cut, the restriction, the stored filters and the chosen columns are
 * the report's, as on core's table. Three regions load on their own:
 *
 * - the rows (local_evidencehub_report_rows): a sort or a page reloads them alone;
 * - the band (local_evidencehub_report_summary): a filter, the scope or the search reload it with the rows;
 * - the grid (local_evidencehub_set_report_preference): a column change is written, and the rows are read
 *   again only once the write has landed, because the report reads the columns in initialise(). The
 *   "Accounts" choice is written there too, and then both regions are read again.
 *
 * The newest choice wins. What the reader asked for is drawn at the press and kept in a ref (wanted, gridasked), so a
 * second choice made before the first is back is built on it. The writes go one after another, whatever they write;
 * nothing is read while one waits, a read it makes stale is dropped, and one read after the last write is
 * everybody's. A read that fails says so with a retry. A write that fails stays pending, kind by kind (the filters,
 * the preference): the rows say so, the control keeps the choice, and the next thing the reader does, the retry
 * included, sends it again first. What else was asked meanwhile is read whether it lands or not. While a filter or
 * the accounts chosen are not stored, the rows are not those the chips name: they are neither downloaded nor selected.
 *
 * One request is in flight per region in effect: core's ajax cannot abort, so each region numbers its
 * requests and drops any answer but the newest. The search is sent 300 ms after the last key, from two
 * characters. The first load draws skeletons with aria-busy; later ones keep the old rows, dimmed, under a
 * 2 px line. The view (Automatic, Table, Cards) is remembered in this browser only, and Automatic is the
 * cards under a 576 px container.
 *
 * A reader who may export dossiers (the rows answer's candecide) gets the selection variant: a box per
 * selectable row and one for the page, and the dock under the rows while anything is selected. The
 * selection belongs to the page on screen (D131): any other page, page size, scope, filter, search, sort or
 * accounts choice empties it, and a re-read of the same rows keeps only the ids still selectable.
 *
 * A pair has no id of its own: its key is the worker and the competency. The shared parts key rows by a
 * number, so each pair gets one the first time this view meets it, kept for the view's life, so a re-read
 * of the same pair finds its selection again.
 *
 * @module     local_evidencehub/hub/HubView
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import type {ReactElement} from 'react';
import {rememberView, storedView, useNarrow} from '../datareport/layout';
import {Pager} from '../datareport/Pager';
import {hold} from '../datareport/pending';
import {RowsRegion} from '../datareport/Rows';
import {fill} from '../datareport/str';
import type {Selection} from '../datareport/types';
import {inspect} from './amd';
import {Band} from './Band';
import {Bar} from './Bar';
import {Cards} from './Cards';
import {SIZING} from './cells';
import {Dock} from './Dock';
import {exportDossiers} from './export';
import {COMPETENCY_FILTER, STATUS_FILTER, allValues, chosen as chosenValue, withChoice, without} from './filters';
import {Grid} from './Grid';
import {getRows, getSummary, resetFilters, setFilters, setPreference} from './repository';
import type {Target} from './repository';
import type {Column, Filter, PairRow, Preference, Preset, RowsAnswer, RowsQuery, Scope, SummaryAnswer, ViewMode,
    ViewProps} from './types';

/** The wait before the search is sent, after the last key (data-report.md). */
const SEARCH_DELAY = 300;

/** The wait before a width set from the keyboard is saved, after the last key. */
const WIDTH_DELAY = 500;

/** How long the dock's button stays pressed after an export is posted: a streamed ZIP leaves the page as it is. */
const POST_GUARD = 3000;

/** The browser key the reader's view choice is remembered under: a convenience of this browser alone. */
const VIEW_KEY = 'local_evidencehub_hub_view';

/** The columns the first skeleton draws, before the report has said which it shows. */
const SKELETON_COLUMNS = ['worker', 'competency', 'status', 'expiry', 'count', 'type', 'issuer'];

/** The kinds of write a read follows, each the name of its hold. */
const FILTERS = 'local_evidencehub/hub:filters';
const PREFERENCE = 'local_evidencehub/hub:preference';

/** A write that failed, sent once more. */
type Repeat = () => void;

/** What is to be read once no write waits: the rows, the panel's counts with them, the band. */
type Owed = {rows: boolean, facets: boolean, band: boolean};

const NOTHING: Owed = {rows: false, facets: false, band: false};
const EVERYTHING: Owed = {rows: true, facets: true, band: true};

/** What the reader asked of the preference, until an answer read with it is drawn; an absent part is as stored. */
type GridAsked = {columns?: {usedefault: boolean, keys: string[]}, suspended?: boolean};

/** The grid as the preference writer takes it. */
type GridPreference = Omit<Preference, 'suspended'>;

/**
 * The widths as the preference stores them.
 *
 * @param {object} map The widths by key.
 * @returns {Array} Each: key, width.
 */
const widthList = (map: Record<string, number>): {key: string, width: number}[] =>
    Object.entries(map).map(([key, width]) => ({key, width}));

/**
 * The grid to write for the columns in force and some widths.
 *
 * The server's "use the default" forgets the widths with the column choice
 * (local_evidencehub_set_report_preference), so a reader on the default columns who sets a width has the
 * default set written as their choice, which keeps the same columns and the width.
 *
 * @param {boolean} usedefault Whether the default columns show.
 * @param {Array} chosen The chosen columns' keys, as the report shows them.
 * @param {object} widths The widths by key.
 * @returns {object} The grid.
 */
const gridOf = (usedefault: boolean, chosen: string[], widths: Record<string, number>): GridPreference => {
    const list = widthList(widths);
    if (usedefault && list.length === 0) {
        return {usedefault: true, columns: [], widths: []};
    }

    return {usedefault: false, columns: chosen, widths: list};
};

/**
 * A rows answer with the grid and the accounts the reader asked for, as the next one will show them once their write
 * has landed.
 *
 * @param {object|null} answer The rows answer, or null before the first.
 * @param {object} asked What the reader asked for.
 * @returns {object|null} The answer, its columns, sets and preference those asked for.
 */
const withAsked = (answer: RowsAnswer | null, asked: GridAsked): RowsAnswer | null => {
    if (answer === null) {
        return null;
    }
    const {columns: grid, suspended} = asked;
    const preference = {...answer.preference, suspended: suspended ?? answer.preference.suspended};
    if (grid === undefined) {
        return {...answer, preference};
    }
    const keys = new Set(grid.keys);

    return {
        ...answer,
        columns: answer.columns.map((column) => (column.fixed ? column : {...column, active: keys.has(column.key)})),
        presets: answer.presets.map((entry) => {
            const offered = entry.columns.filter((key) => answer.columns.some((column) => column.key === key));
            return {...entry, active: offered.length === keys.size && offered.every((key) => keys.has(key))};
        }),
        preference: {...preference, usedefault: grid.usedefault, columns: grid.usedefault ? [] : grid.keys},
    };
};

/**
 * The filters as the panel draws them: their values as the reader asked for them, each with its options as the rows
 * last counted them.
 *
 * @param {Array|null} asked The filters asked for, or null while the answer's own stand.
 * @param {object|null} rows The last rows answer, or null before the first.
 * @param {object} counted Each filter as last counted, by name.
 * @returns {Array} The filters.
 */
const drawnFilters = (asked: Filter[] | null, rows: RowsAnswer | null, counted: Record<string, Filter>): Filter[] =>
    (asked ?? rows?.filters ?? []).map((filter) => (counted[filter.name]
        ? {...filter, options: counted[filter.name].options}
        : filter));

/**
 * What the view reads off the last rows answer, with the defaults before the first.
 *
 * @param {object|null} rows The answer, or null before the first.
 * @returns {object} The column catalogue, whether the default columns show, whether suspended accounts are
 *     listed, and whether the reader may select rows.
 */
const settingsOf = (rows: RowsAnswer | null): {allcolumns: Column[], usedefault: boolean, suspended: boolean,
        candecide: boolean} => (rows === null
    ? {allcolumns: [], usedefault: true, suspended: false, candecide: false}
    : {
        allcolumns: rows.columns,
        usedefault: rows.preference.usedefault,
        suspended: rows.preference.suspended,
        candecide: rows.candecide,
    });

/**
 * What the bar and the band read off the rows in force: whether there are some to download, and the status the
 * stored filter holds, which the band lists even at 0.
 *
 * @param {object|null} rows The last rows answer, or null before the first.
 * @param {Array} filters The report's filters as the panel draws them.
 * @returns {object} downloadable, chosenstatus.
 */
const listFacts = (rows: RowsAnswer | null, filters: Filter[]): {downloadable: boolean, chosenstatus: string} => {
    const statusfilter = filters.find((filter) => filter.name === STATUS_FILTER && filter.applied);

    return {
        downloadable: rows !== null && rows.total > 0,
        chosenstatus: statusfilter ? chosenValue(statusfilter) : '',
    };
};

/**
 * What the rows' region says of the rows in force. No rows is an answer only for what was asked last: until that is
 * read, the region has none to show and draws its skeleton, or the error.
 *
 * @param {object} labels The strings.
 * @param {object|null} rows The last rows answer, or null before the first.
 * @param {boolean} unread Whether the answer is for something other than what was asked last.
 * @param {boolean} unsaved Whether a choice of the reader's was not saved.
 * @returns {object} loaded, total, problem.
 */
const regionFacts = (labels: Record<string, string>, rows: RowsAnswer | null, unread: boolean,
        unsaved: boolean): {loaded: boolean, total: number, problem: string} => ({
    loaded: rows !== null && !(unread && rows.total === 0),
    total: rows?.total ?? 0,
    problem: unsaved ? labels.saveerror : labels.loaderror,
});

/**
 * Whether anything narrows the rows: a filter, the search, or a scope other than every pair.
 *
 * @param {Array} filters The filters as drawn.
 * @param {object} query What is asked for.
 * @returns {boolean} Whether something does.
 */
const isNarrowed = (filters: Filter[], query: RowsQuery): boolean =>
    filters.some((filter) => filter.applied) || query.search !== '' || query.scope !== 'all';

/**
 * The hub's view.
 *
 * @param {object} props The props hub_report_view::props() wrote; see ViewProps.
 * @returns {object} The view.
 */
const HubView = (props: ViewProps): ReactElement => {
    const {labels, reportid} = props;
    const target = useMemo<Target>(() => ({contextid: props.contextid, templateid: props.templateid}),
        [props.contextid, props.templateid]);
    const root = useRef<HTMLDivElement | null>(null);
    // Automatic is cards under a 576 px container: the report's own width, not the window's.
    const narrow = useNarrow(root);
    const [view, setViewState] = useState<ViewMode>(() => storedView(VIEW_KEY));

    const initial: RowsQuery = {
        scope: 'attention',
        search: '',
        page: 0,
        perpage: props.perpage,
        sort: '',
        direction: 'asc',
    };
    const query = useRef<RowsQuery>(initial);
    const [current, setCurrent] = useState<RowsQuery>(initial);
    const [searchtext, setSearchtext] = useState('');

    const [answered, setAnswered] = useState<RowsAnswer | null>(null);
    const [rowsloading, setRowsloading] = useState(true);
    const [rowserror, setRowserror] = useState(false);
    // Whether the rows on screen, none included, answer for something other than what was asked last.
    const [unread, setUnread] = useState(false);
    const [summary, setSummary] = useState<SummaryAnswer | null>(null);
    const [bandloading, setBandloading] = useState(true);
    const [banderror, setBanderror] = useState(false);
    // A write in flight: the regions it moves dim at the press, not when the write has answered.
    const [writing, setWriting] = useState(false);
    const [bandwriting, setBandwriting] = useState(false);
    // The writes not landed yet that a read follows, and what is owed once they are all back.
    const writes = useRef(0);
    const owed = useRef<Owed>(NOTHING);
    // The turn of the next write; the newest write of each kind, and the ones among them that failed.
    const queue = useRef<Promise<unknown>>(Promise.resolve());
    const queued = useRef(0);
    const newest = useRef<Record<string, Repeat>>({});
    const failed = useRef<Record<string, Repeat>>({});
    // What failed, for the reader: a choice that was not saved, and whether it names another set of rows.
    const [unsaved, setUnsaved] = useState(false);
    const [misfit, setMisfit] = useState(false);
    // Whether a choice that names another set of rows was stored, and the rows on screen are still those from before.
    const [outdated, setOutdated] = useState(false);
    // The filters the reader asked for, until an answer read with them is drawn; null while the answer's own stand.
    const wanted = useRef<Filter[] | null>(null);
    const [asked, setAsked] = useState<Filter[] | null>(null);
    const gridasked = useRef<GridAsked>({});
    const [grid, setGrid] = useState<GridAsked>({});
    const rows = useMemo(() => withAsked(answered, grid), [answered, grid]);
    const [widths, setWidthsState] = useState<Record<string, number>>({});
    // The widths as they are now, for a write that waits or is repeated: every write of the preference carries them.
    const widthsnow = useRef<Record<string, number>>({});
    const [counted, setCounted] = useState<Record<string, Filter>>({});
    const [selected, setSelected] = useState<ReadonlySet<number>>(() => new Set<number>());
    const [posting, setPosting] = useState(false);

    const ids = useRef(new Map<string, number>());
    const rowsseq = useRef(0);
    const bandseq = useRef(0);
    // The panel's counts asked for and not drawn yet: any read of the rows asks for them until one brings them.
    const countsowed = useRef(false);
    const rowshold = useRef<(() => void) | null>(null);
    const bandhold = useRef<(() => void) | null>(null);
    const searchtimer = useRef<number | null>(null);
    const searchhold = useRef<(() => void) | null>(null);
    const widthsread = useRef(false);
    const widthtimer = useRef<number | null>(null);
    const widthhold = useRef<(() => void) | null>(null);
    const widthspending = useRef(false);
    const flushref = useRef<() => void>(() => undefined);
    const posttimer = useRef<number | null>(null);
    // The Inspect button of a pair changed in its drawer, until the rows that may no longer list it are drawn.
    const changed = useRef<HTMLElement | null>(null);
    const readAgain = useRef<(what: Owed) => void>(() => undefined);

    /**
     * The number the shared parts key a pair by: given the first time the view meets the pair.
     *
     * @param {number} userid The worker.
     * @param {number} competencyid The competency.
     * @returns {number} The pair's number.
     */
    const idOf = useCallback((userid: number, competencyid: number): number => {
        const key = `${userid}:${competencyid}`;
        let id = ids.current.get(key);
        if (id === undefined) {
            id = ids.current.size + 1;
            ids.current.set(key, id);
        }
        return id;
    }, []);

    /**
     * Draw the widths, and keep them for the writes that carry them.
     *
     * @param {object} next The widths by key.
     * @returns {void}
     */
    const setWidths = useCallback((next: Record<string, number>): void => {
        widthsnow.current = next;
        setWidthsState(next);
    }, []);

    /**
     * Read a page of rows; an answer to an older request than the newest is dropped.
     *
     * @param {object} what What to read.
     * @param {boolean} facets Whether the panel's counts can have moved, and so are asked for.
     * @returns {void}
     */
    const loadRows = useCallback((what: RowsQuery, facets: boolean): void => {
        const seq = ++rowsseq.current;
        countsowed.current = countsowed.current || facets;
        if (!rowshold.current) {
            rowshold.current = hold('local_evidencehub/hub:rows');
        }
        setRowsloading(true);
        if (Object.keys(failed.current).length === 0) {
            // Taken away as the read starts, so a second failure is a new alert.
            setRowserror(false);
        }
        getRows(target, what, countsowed.current).then((answer) => {
            if (seq !== rowsseq.current) {
                return;
            }
            if (answer.counted) {
                countsowed.current = false;
                setCounted(Object.fromEntries(answer.filters.map((filter) => [filter.name, filter])));
            }
            if (!widthsread.current) {
                widthsread.current = true;
                setWidths(Object.fromEntries(answer.preference.widths.map((entry) => [entry.key, entry.width])));
            }
            if (answer.page !== query.current.page) {
                // Past the last page (a filter shrank the rows): the server answered the last one.
                query.current = {...query.current, page: answer.page};
                setCurrent(query.current);
            }
            if (!failed.current[FILTERS]) {
                wanted.current = null;
                setAsked(null);
            }
            if (!failed.current[PREFERENCE]) {
                gridasked.current = {};
                setGrid({});
            }
            setAnswered(answer);
            setOutdated(false);
            // Only rows of this answer that may be selected stay selected: none out of sight.
            setSelected((before) => {
                const open = new Set(answer.rows.filter((row) => row.selectable)
                    .map((row) => idOf(row.userid, row.competencyid)));
                const kept = Array.from(before).filter((id) => answer.candecide && open.has(id));
                return kept.length === before.size ? before : new Set(kept);
            });
            setRowserror(Object.keys(failed.current).length > 0);
            setUnread(Object.keys(failed.current).length > 0);
            setRowsloading(false);
            return;
        }).catch(() => {
            if (seq === rowsseq.current) {
                setRowserror(true);
                setUnread(true);
                setRowsloading(false);
            }
        });
    }, [target, idOf, setWidths]);

    /**
     * Read the band's figures; an answer to an older request than the newest is dropped.
     *
     * @param {object} what The scope and the search to summarise.
     * @returns {void}
     */
    const loadBand = useCallback((what: RowsQuery): void => {
        const seq = ++bandseq.current;
        if (!bandhold.current) {
            bandhold.current = hold('local_evidencehub/hub:band');
        }
        setBandloading(true);
        setBanderror(false);
        getSummary(target, what.scope, what.search).then((answer) => {
            if (seq === bandseq.current) {
                setSummary(answer);
                setBanderror(false);
                setBandloading(false);
            }
            return;
        }).catch(() => {
            if (seq === bandseq.current) {
                setBanderror(true);
                setBandloading(false);
            }
        });
    }, [target]);

    /**
     * Owe a read for when no write waits.
     *
     * @param {object} what What it reads, added to what is owed already.
     * @returns {void}
     */
    const owe = useCallback((what: Owed): void => {
        owed.current = {
            rows: owed.current.rows || what.rows,
            facets: owed.current.facets || what.facets,
            band: owed.current.band || what.band,
        };
    }, []);

    /**
     * Send again the writes that failed, if any: the read follows whether they land or not.
     *
     * @param {object} what What to read then.
     * @returns {boolean} Whether there was one.
     */
    const resend = useCallback((what: Owed): boolean => {
        const again = Object.values(failed.current);
        if (again.length === 0) {
            return false;
        }
        owe(what);
        again.forEach((write) => write());

        return true;
    }, [owe]);

    /**
     * Change what is asked for and read the regions it moves; while a write waits, or a failed one is sent again, the
     * read after it does. Another set of rows: the selection goes.
     *
     * @param {object} change The parts of the query that change.
     * @param {boolean} readband Whether the band moves (and so the panel's counts).
     * @returns {void}
     */
    const run = useCallback((change: Partial<RowsQuery>, readband: boolean): void => {
        query.current = {...query.current, ...change};
        setCurrent(query.current);
        setSelected(new Set<number>());
        const what = {rows: true, facets: readband, band: readband};
        if (writes.current > 0) {
            owe(what);
            return;
        }
        if (resend(what)) {
            return;
        }
        loadRows(query.current, readband);
        if (readband) {
            loadBand(query.current);
        }
    }, [loadRows, loadBand, owe, resend]);

    // Behat waits on these holds: each is released once the answer it waited for has been drawn.
    useEffect(() => {
        if (!rowsloading && rowshold.current) {
            rowshold.current();
            rowshold.current = null;
        }
    }, [rowsloading, answered, rowserror]);
    useEffect(() => {
        if (!bandloading && bandhold.current) {
            bandhold.current();
            bandhold.current = null;
        }
    }, [bandloading, summary, banderror]);

    // A pair changed in its drawer may have left the rows, and the button the focus went back to with it.
    useEffect(() => {
        const button = changed.current;
        if (rowsloading || button === null) {
            return;
        }
        changed.current = null;
        if (!button.isConnected && (document.activeElement === null || document.activeElement === document.body)) {
            root.current?.querySelector<HTMLElement>('[data-region="local-evidencehub-rows"]')?.focus();
        }
    }, [rowsloading, answered]);

    // The first load: both regions, in parallel, each in a request of its own.
    useEffect(() => {
        loadRows(query.current, true);
        loadBand(query.current);
    }, [loadRows, loadBand]);

    // A pending search is dropped with the component, and its hold released; a pending width is saved.
    useEffect(() => () => {
        if (searchtimer.current !== null) {
            window.clearTimeout(searchtimer.current);
        }
        if (posttimer.current !== null) {
            window.clearTimeout(posttimer.current);
        }
        searchhold.current?.();
        flushref.current();
    }, []);

    /**
     * Remember the view and draw it.
     *
     * @param {string} chosen auto, table or cards.
     * @returns {void}
     */
    const setView = (chosen: ViewMode): void => {
        setViewState(chosen);
        rememberView(VIEW_KEY, chosen);
    };

    /**
     * Draw the search's text, and drop the one still to be sent.
     *
     * @param {string} text What the field holds.
     * @returns {void}
     */
    const typed = (text: string): void => {
        setSearchtext(text);
        if (searchtimer.current !== null) {
            window.clearTimeout(searchtimer.current);
            searchtimer.current = null;
        }
    };

    /**
     * The search as typed: sent 300 ms after the last key, from the minimum length; cleared at once.
     *
     * @param {string} text What the field holds.
     * @returns {void}
     */
    const onSearch = (text: string): void => {
        typed(text);
        const trimmed = text.trim();
        const applied = trimmed.length >= props.searchmin ? trimmed : '';
        if (applied === query.current.search) {
            searchhold.current?.();
            searchhold.current = null;
            return;
        }
        if (text === '') {
            searchhold.current?.();
            searchhold.current = null;
            run({search: '', page: 0}, true);
            return;
        }
        if (!searchhold.current) {
            searchhold.current = hold('local_evidencehub/hub:search');
        }
        searchtimer.current = window.setTimeout(() => {
            searchtimer.current = null;
            run({search: applied, page: 0}, true);
            searchhold.current?.();
            searchhold.current = null;
        }, SEARCH_DELAY);
    };

    /**
     * Send a write once those before it have answered, so the server keeps the newest.
     *
     * @param {Function} write The write.
     * @returns {Promise} The write's own answer.
     */
    const inTurn = (write: () => Promise<unknown>): Promise<unknown> => {
        const turn = queued.current === 0 ? write() : queue.current.then(write);
        queued.current += 1;
        queue.current = turn.catch(() => undefined).then(() => {
            queued.current -= 1;
            return;
        });

        return turn;
    };

    /**
     * Say what failed as it stands: whether any choice is not saved, and whether one of them is a filter or the
     * accounts, so the rows are not those the reader sees named.
     *
     * @returns {void}
     */
    const noteFailed = (): void => {
        setUnsaved(Object.keys(failed.current).length > 0);
        setMisfit(failed.current[FILTERS] !== undefined
            || (failed.current[PREFERENCE] !== undefined && gridasked.current.suspended !== undefined));
    };

    /**
     * Write something the rows depend on, then read what it moves once no other write waits. The regions dim at the
     * press: the write is a round trip of its own, and the reader would otherwise wait for it with nothing moving.
     * Each write of a kind carries that kind whole, so a newer one stands for those before it: only the newest is
     * ever sent again. A kind that failed holds back no read of the other.
     *
     * @param {string} key The kind, FILTERS or PREFERENCE.
     * @param {Function} write The write: core's filters, or the plugin's preference.
     * @param {boolean} another Whether it lists another set of rows, so the band moves with them, the page is the first
     *     and the selection goes (D131); a column alone reads the same rows again.
     * @returns {void}
     */
    const writeThenRead = (key: string, write: () => Promise<unknown>, another: boolean): void => {
        /**
         * Write it once more.
         *
         * @returns {void}
         */
        const again = (): void => writeThenRead(key, write, another);
        const release = hold(key);
        writes.current += 1;
        setWriting(true);
        newest.current[key] = again;
        delete failed.current[key];
        if (Object.keys(failed.current).length === 0) {
            setRowserror(false);
        }
        noteFailed();
        // A read in flight was asked before this choice: its answer is not drawn, and another is owed for it.
        if (rowshold.current !== null) {
            owe({...NOTHING, rows: true});
        }
        rowsseq.current += 1;
        if (another) {
            setBandwriting(true);
            setSelected(new Set<number>());
            owe({...NOTHING, band: bandhold.current !== null});
            bandseq.current += 1;
        }
        inTurn(write).then(() => {
            if (another) {
                query.current = {...query.current, page: 0};
                setSelected(new Set<number>());
                setOutdated(true);
            }
            owe(another ? EVERYTHING : {...NOTHING, rows: true});
            return;
        }).catch(() => {
            if (newest.current[key] === again) {
                failed.current[key] = again;
                if (another) {
                    setSelected(new Set<number>());
                }
            }
        }).finally(() => {
            writes.current -= 1;
            if (writes.current === 0) {
                setWriting(false);
                setBandwriting(false);
                if (Object.keys(failed.current).length > 0) {
                    setRowserror(true);
                    setUnread(true);
                }
                noteFailed();
                const what = owed.current;
                owed.current = NOTHING;
                setCurrent(query.current);
                if (what.rows) {
                    loadRows(query.current, what.facets);
                }
                if (what.band) {
                    loadBand(query.current);
                }
            }
            release();
        });
    };

    /**
     * Repeat what failed: the writes that did not land, whose read follows them, or the read alone; while a write
     * waits, the read after it.
     *
     * @param {object} what What the retry's region reads.
     * @returns {void}
     */
    const retry = (what: Owed): void => {
        if (resend(what)) {
            return;
        }
        if (writes.current > 0) {
            owe(what);
            return;
        }
        if (what.rows) {
            loadRows(query.current, what.facets);
        }
        if (what.band) {
            loadBand(query.current);
        }
    };
    // The drawer calls the newest one, long after the render that opened it.
    readAgain.current = retry;

    /**
     * Draw the filters asked for and store them in core's store, then read both regions again from the first page.
     *
     * @param {Array} next Every filter of the report, as asked for.
     * @param {Function} write The write: core's set or reset.
     * @returns {void}
     */
    const writeFilters = (next: Filter[], write: () => Promise<boolean>): void => {
        wanted.current = next;
        setAsked(next);
        writeThenRead(FILTERS, write, true);
    };

    /**
     * Store a new set of filters: the whole of it, since core replaces the whole.
     *
     * @param {Array} next Every filter of the report, as asked for.
     * @returns {void}
     */
    const storeFilters = (next: Filter[]): void => writeFilters(next, () => setFilters(reportid, allValues(next)));

    const filters = drawnFilters(asked, rows, counted);

    /**
     * Set one filter to one option: the band's lines write the status and the competency filters this way.
     *
     * @param {string} name The filter's name.
     * @param {string} value The option.
     * @returns {void}
     */
    const setChoice = (name: string, value: string): void => {
        const filter = filters.find((entry) => entry.name === name);
        if (filter) {
            storeFilters(withChoice(wanted.current ?? filters, filter, value));
        }
    };

    const {allcolumns, usedefault, suspended, candecide} = settingsOf(rows);
    const chosenkeys = allcolumns.filter((column) => !column.fixed && column.active).map((column) => column.key);

    /**
     * Send the preference as the reader has it when it is sent: the columns, the accounts and the widths of then.
     *
     * @returns {Promise} The writer's answer.
     */
    const sendPreference = (): Promise<Preference> => {
        const {columns, suspended: accounts} = gridasked.current;
        const {usedefault: standard, keys} = columns ?? {usedefault, keys: chosenkeys};

        return setPreference(target, gridOf(standard, keys, widthsnow.current), accounts ?? null);
    };

    /**
     * Draw a part of the preference the rows depend on and store it, the part asked for before it included.
     *
     * @param {object} part The columns, or the accounts.
     * @returns {void}
     */
    const ask = (part: GridAsked): void => {
        gridasked.current = {...gridasked.current, ...part};
        setGrid(gridasked.current);
        // An accounts choice not landed yet goes with a column's write, and moves the band with it.
        writeThenRead(PREFERENCE, sendPreference, gridasked.current.suspended !== undefined);
    };

    /**
     * Store the widths alone: no row depends on them, and a failure costs the reader a width.
     *
     * @returns {void}
     */
    const storeWidths = (): void => {
        const release = hold('local_evidencehub/hub:widths');
        inTurn(sendPreference).catch(() => undefined).finally(release);
    };

    /**
     * Show or hide one column. The menu answers at once; the grid follows when the rows come back with the column.
     *
     * @param {string} key The column key.
     * @param {boolean} on Whether to show it.
     * @returns {void}
     */
    const onColumn = (key: string, on: boolean): void => {
        const before = gridasked.current.columns?.keys ?? chosenkeys;
        ask({columns: {usedefault: false, keys: on ? [...before, key] : before.filter((chosen) => chosen !== key)}});
    };

    /**
     * Save the widths waiting to be saved, if any: once, whatever number of steps led to them.
     *
     * @returns {void}
     */
    const flushWidths = (): void => {
        if (widthtimer.current !== null) {
            window.clearTimeout(widthtimer.current);
            widthtimer.current = null;
        }
        if (widthspending.current) {
            widthspending.current = false;
            storeWidths();
        }
        widthhold.current?.();
        widthhold.current = null;
    };
    // The timer and the unmount call the newest flush, which writes the columns as they are then.
    flushref.current = flushWidths;

    /**
     * One column's width, drawn at once; null restores its default. A drag's release and a double click
     * write it now; a key step (defer) waits for the last key, or for the handle to lose the focus.
     *
     * @param {string} key The column key.
     * @param {number|null} width Pixels, or null.
     * @param {boolean} defer Whether to wait for more steps before writing.
     * @returns {void}
     */
    const onWidth = (key: string, width: number | null, defer = false): void => {
        const next = {...widthsnow.current};
        if (width === null) {
            delete next[key];
        } else {
            next[key] = width;
        }
        setWidths(next);
        widthspending.current = true;
        if (!defer) {
            flushWidths();
            return;
        }
        if (widthtimer.current !== null) {
            window.clearTimeout(widthtimer.current);
        }
        if (!widthhold.current) {
            widthhold.current = hold('local_evidencehub/hub:width');
        }
        widthtimer.current = window.setTimeout(() => flushref.current(), WIDTH_DELAY);
    };

    /**
     * Apply one of the Columns menu's sets, as the reader's own choice of its columns.
     *
     * @param {object} preset The set.
     * @returns {void}
     */
    const onPreset = (preset: Preset): void => ask({columns: {usedefault: false, keys: preset.columns}});

    /**
     * Sort by a column: a second press on the sorted one turns the order round, whether the first is answered or not.
     * The arrow is the order asked for, drawn at the press.
     *
     * @param {string} key The column key.
     * @returns {void}
     */
    const onSort = (key: string): void => {
        const direction = query.current.sort === key && query.current.direction === 'asc' ? 'desc' : 'asc';
        run({sort: key, direction, page: 0}, false);
    };

    /**
     * Open a pair's drawer from its Inspect button, holding Behat's counter until the drawer has opened. A form saved
     * there changes the row, the panel's counts and the band: they are read again where the reader is, the scope, the
     * search, the sort, the page and the selection kept.
     *
     * @param {HTMLElement} button The button pressed.
     * @returns {void}
     */
    const onInspect = (button: HTMLElement): void => {
        const release = hold('local_evidencehub/hub:inspect');
        inspect(button, props.contextid, props.templateid, () => {
            changed.current = button;
            readAgain.current(EVERYTHING);
        }).finally(release);
    };

    // The rows with their numbers, and the selection over them.
    const list: PairRow[] = useMemo(
        () => (rows?.rows ?? []).map((row) => ({...row, id: idOf(row.userid, row.competencyid)})),
        [rows, idOf],
    );
    const decides = candecide && props.exportform !== null;
    // Rows the filters on show do not name are not selected: the page's box would take them unseen. A tick made
    // while the right ones are on their way counts only once they are drawn, and only on a row still among them.
    const others = misfit || (outdated && rowserror);
    const locked = new Set(list.filter((row) => others || !row.selectable).map((row) => row.id));
    const chosen = list.filter((row) => !bandwriting && !outdated && selected.has(row.id) && !locked.has(row.id));
    /**
     * Select or release one row; a row that may not be selected is never added.
     *
     * @param {number} id The row's number.
     * @param {boolean} on Whether to select it.
     * @returns {void}
     */
    const onSelect = (id: number, on: boolean): void => setSelected((before) => {
        const next = new Set(before);
        if (on && !locked.has(id)) {
            next.add(id);
        } else {
            next.delete(id);
        }
        return next;
    });

    /**
     * Select every selectable row of this page, and no other, or release them all.
     *
     * @param {boolean} on Whether to select them.
     * @returns {void}
     */
    const onSelectPage = (on: boolean): void => setSelected(
        () => (on ? new Set(list.filter((row) => !locked.has(row.id)).map((row) => row.id)) : new Set<number>())
    );

    /**
     * A row box's name: "Select" and the pair.
     *
     * @param {object} row The row.
     * @returns {string} The name.
     */
    const boxLabel = (row: PairRow): string => fill(labels.selectrow, row.drawertitle);

    const selection: Selection<PairRow> | undefined = decides ? {
        selected,
        locked,
        label: boxLabel,
        pagelabel: labels.selectpage,
        onSelect,
        onSelectPage,
    } : undefined;

    /**
     * Post the export of the selected rows' workers' dossiers; the button acts once for a while.
     *
     * @returns {void}
     */
    const onExport = (): void => {
        if (props.exportform === null || chosen.length === 0 || posting) {
            return;
        }
        setPosting(true);
        posttimer.current = window.setTimeout(() => {
            posttimer.current = null;
            setPosting(false);
        }, POST_GUARD);
        exportDossiers({
            ...props.exportform,
            contextid: props.contextid,
            templateid: props.templateid,
            pairs: chosen.map((row) => ({userid: row.userid, competencyid: row.competencyid})),
        });
    };

    const identity = allcolumns.filter((column) => column.key.startsWith('identity:'));
    const shown = allcolumns.filter((column) => column.key === 'worker' || column.key === 'competency'
        || (!column.fixed && column.active));
    const cards = view === 'cards' || (view === 'auto' && narrow);
    // The rows as the reader views them; the region draws them only once an answer has some.
    let body: ReactElement | null = null;
    if (rows !== null) {
        body = cards ? (
            <Cards
                labels={labels}
                columns={shown}
                identity={identity}
                rows={list}
                single={narrow}
                selection={selection}
                onInspect={onInspect}
            />
        ) : (
            <Grid
                labels={labels}
                columns={shown}
                identity={identity}
                rows={list}
                widths={widths}
                sort={current.sort}
                direction={current.direction}
                selection={selection}
                onInspect={onInspect}
                onSort={onSort}
                onWidth={onWidth}
                onWidthCommit={() => flushref.current()}
            />
        );
    }
    const skeleton: Column[] = SKELETON_COLUMNS.map((key) => ({
        key,
        title: key === 'worker' ? labels.worker : '',
        sortable: false,
        "default": true,
        active: true,
        fixed: key === 'worker',
    }));
    const workers = new Set(chosen.map((row) => row.userid)).size;
    // Nothing acts on the rows before the first ones have arrived: no Download (listFacts()), no dock (below).
    const facts = listFacts(rows, filters);

    return (
        <div className="local-evidencehub-rview-root" ref={root} data-region="local-evidencehub-hubview">
            <Band
                labels={labels}
                summary={summary}
                loading={bandloading || bandwriting}
                error={banderror}
                canfilter={rows !== null}
                chosenstatus={facts.chosenstatus}
                onStatus={(status) => setChoice(STATUS_FILTER, String(status))}
                onCompetency={(competencyid) => setChoice(COMPETENCY_FILTER, String(competencyid))}
                onRetry={() => retry({...NOTHING, band: true})}
            />
            <Bar
                labels={labels}
                assets={props.assets}
                narrow={narrow}
                scope={current.scope}
                summary={summary}
                total={rows === null ? null : rows.total}
                filters={filters}
                columns={allcolumns.filter((column) => !column.key.startsWith('identity:'))}
                presets={rows?.presets ?? []}
                usedefault={usedefault}
                haswidths={Object.keys(widths).length > 0}
                suspended={suspended}
                view={view}
                search={searchtext}
                searchmin={props.searchmin}
                searching={rowsloading}
                matrixurl={props.matrixurl}
                tableurl={props.tableurl}
                downloadurl={props.downloadurl}
                formats={props.formats}
                appliedsearch={current.search}
                sort={current.sort}
                direction={current.direction}
                downloadable={facts.downloadable}
                downloadheld={bandwriting || misfit}
                onScope={(scope: Scope) => run({scope, page: 0}, true)}
                onSearch={onSearch}
                onFilter={(filter, value) => storeFilters(withChoice(wanted.current ?? filters, filter, value))}
                onRemoveFilter={(filter) => storeFilters(without(wanted.current ?? filters, filter))}
                onClearFilters={() => writeFilters(without(filters), () => resetFilters(reportid))}
                onClearAll={() => {
                    typed('');
                    searchhold.current?.();
                    searchhold.current = null;
                    const searched = query.current.search !== '';
                    query.current = {...query.current, search: ''};
                    if (wanted.current !== null || filters.some((filter) => filter.applied)) {
                        writeFilters(without(filters), () => resetFilters(reportid));
                        if (searched) {
                            // The search is no part of the write: its clearing is read even when the write fails.
                            owe(EVERYTHING);
                        }
                    } else {
                        run({page: 0}, true);
                    }
                }}
                onAccounts={(on) => ask({suspended: on})}
                onColumn={onColumn}
                onPreset={onPreset}
                onDefaultColumns={() => {
                    // The server forgets the widths with the column choice.
                    setWidths({});
                    ask({columns: {
                        usedefault: true,
                        keys: allcolumns.filter((column) => !column.fixed && column.default).map((column) => column.key),
                    }});
                }}
                onResetWidths={() => {
                    setWidths({});
                    storeWidths();
                }}
                onView={setView}
            />
            <RowsRegion
                labels={labels}
                loading={rowsloading || writing}
                {...regionFacts(labels, rows, unread, unsaved)}
                error={rowserror}
                filtered={isNarrowed(filters, current)}
                cards={cards}
                narrow={narrow}
                skeleton={{columns: skeleton, lead: 'worker', widths, sizing: SIZING}}
                dock={rows !== null && decides && chosen.length > 0 ? (
                    <Dock labels={labels} count={chosen.length} workers={workers} posting={posting} onExport={onExport} />
                ) : null}
                onRetry={() => retry({rows: true, facets: true, band: false})}
            >
                {body}
            </RowsRegion>
            {rows !== null && rows.total > 0 ? (
                <Pager
                    labels={labels}
                    page={current.page}
                    perpage={current.perpage}
                    perpages={props.perpages}
                    total={rows.total}
                    shown={rows.rows.length}
                    narrow={narrow}
                    onPage={(page) => run({page}, false)}
                    onPerpage={(perpage) => run({perpage, page: 0}, false)}
                />
            ) : null}
        </div>
    );
};

export default HubView;
