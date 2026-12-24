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
 * The filter bar above the rows (the Design System's filter-bar.md, chip.md, menu.md, filter-panel.md).
 *
 * The scope, the count, a capsule of icon buttons - Filters with its loud counter, Columns, View and,
 * where a view offers one, Download - and the search by name in a capsule of its own, folded to its
 * button until pressed or `/` is typed; the chips of what is in force on a row of their own, then
 * "Clear all". One layer is open at a time; Escape or a press outside closes it and gives the focus
 * back to its button. Each menu hangs under its own button, the panel under the row of controls (never
 * under the chips); at the narrow step (the view's container under 576 px) the menus hang from the
 * controls' end, the scope takes a line of its own after them, and the open search takes the line.
 *
 * The open search: Escape closes it whatever it holds, the text staying in force, and gives the focus
 * back to its button; leaving it empty closes it too, under a press only as the click arrives
 * ({@see ./press}): the capsule beside it moves; the eraser clears the text and keeps it open. The text in
 * force shows as a chip only while the field is closed, so it is never said twice.
 *
 * What differs between views arrives as props: the scope's values, the facets and their values with
 * the callback that writes a change where the view keeps its filters, the chips of the filters in
 * force, the column catalogue and its sets, the View choices and the link to the view's server table,
 * and the Download links (none: no Download button). Columns starts with the sets, each handed to the
 * view as the reader's choice, then lists the catalogue, a fixed column always shown, and ends with
 * the default columns and "Reset column widths". A view may put a link of its own at the end of the
 * chips' row (`aside`: the queue's "Open the report"), which then shows with no chip in force too.
 *
 * Strings read from the view's labels: scope, count (and count_one), filters, filterson, columns,
 * presets, always, defaultcolumns, resetwidths, view, viewauto, viewautohint, table, cards, coretable,
 * download, search, cleartext, removefilter, searchchip, clearall, and FilterPanel's.
 *
 * @module     local_evidencehub/datareport/Bar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useEffect, useId, useRef, useState} from 'react';
import type {KeyboardEvent, ReactElement, ReactNode} from 'react';
import {FilterPanel} from './FilterPanel';
import {Icon} from './icons';
import {SetItems, menuKeys} from './menus';
import {followPress} from './press';
import {Segmented} from './Segmented';
import {fill, fillCount, num} from './str';
import type {Chip, Choice, Column, ColumnSet, DownloadLink, FacetDefinition, ViewLink, ViewMode} from './types';

type Layer = 'filters' | 'columns' | 'view' | 'download' | null;

type BarProps = {
    labels: Record<string, string>,
    narrow: boolean,
    scopes: Choice[],
    scope: string,
    total: number | null,
    facets: FacetDefinition[],
    values: Record<string, string>,
    panelnote?: ReactNode,
    chips: Chip[],
    aside?: ReactNode,
    columns: Column[],
    sets: ColumnSet[],
    usedefault: boolean,
    haswidths: boolean,
    view: ViewMode,
    views: ViewMode[],
    tableurl: string,
    viewlinks?: ViewLink[],
    downloads: DownloadLink[],
    /** Whether the download is held back for now: its button keeps its place, so the ones beside it do not move. */
    downloadheld?: boolean,
    search: string,
    searchmin: number,
    searching: boolean,
    onScope: (scope: string) => void,
    onSearch: (text: string) => void,
    onFacet: (name: string, value: string) => void,
    onRemoveChip: (key: string) => void,
    onClearFilters: () => void,
    onClearAll: () => void,
    onColumn: (key: string, on: boolean) => void,
    onSet: (name: string) => void,
    onDefaultColumns: () => void,
    onResetWidths: () => void,
    onView: (view: ViewMode) => void,
};

/**
 * The View menu's links after its choices: other pages of the same rows, then the view's server table, after a
 * separator; nothing without any.
 *
 * @param {object} props The links, the server table's address ('' for none) and its label.
 * @returns {object|null} The separator and the links.
 */
const ViewLinks = ({links, tableurl, label}: {links: ViewLink[], tableurl: string, label: string}): ReactElement | null => {
    if (tableurl === '' && links.length === 0) {
        return null;
    }

    return (
        <>
            <div className="local-evidencehub-rview-menu-sep" role="separator" />
            {links.map((link) => (
                <a key={link.key} className="local-evidencehub-rview-menu-item" role="menuitem" tabIndex={-1} href={link.href}>
                    <Icon name={link.icon} />
                    <span className="local-evidencehub-rview-menu-label">{link.label}</span>
                </a>
            ))}
            {tableurl !== '' ? (
                <a className="local-evidencehub-rview-menu-item" role="menuitem" tabIndex={-1} href={tableurl}>
                    <Icon name="table" />
                    <span className="local-evidencehub-rview-menu-label">{label}</span>
                </a>
            ) : null}
        </>
    );
};

/**
 * How many rows there are. At the narrow step the visible count is the bare number; the full sentence stays for
 * assistive technology.
 *
 * @param {object} props The strings, the count (null before the first answer) and whether the bar is at its narrow step.
 * @returns {object} The count's text.
 */
const Count = ({labels, total, narrow}: {labels: Record<string, string>, total: number | null, narrow: boolean}): ReactElement => {
    if (total === null) {
        return <>…</>;
    }
    const full = fillCount(labels, 'count', total, num(total));

    return narrow ? (
        <>
            <span aria-hidden="true">{num(total)}</span>
            <span className="visually-hidden">{full}</span>
        </>
    ) : <>{full}</>;
};

/**
 * The bar.
 *
 * @param {object} props See BarProps.
 * @returns {object} The bar.
 */
export const Bar = (props: BarProps): ReactElement => {
    const {labels, chips, columns} = props;
    const uid = useId();
    const root = useRef<HTMLDivElement | null>(null);
    const searchinput = useRef<HTMLInputElement | null>(null);
    const searchbutton = useRef<HTMLButtonElement | null>(null);
    const refocus = useRef(false);
    const chiprow = useRef<HTMLDivElement | null>(null);
    // The control of the chips' row last pressed, and which chip it was: the focus moves on once it is gone.
    const leaving = useRef<{element: HTMLElement, at: number} | null>(null);
    const [layer, setLayer] = useState<Layer>(null);
    const [searchopen, setSearchopen] = useState(props.search !== '');
    const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
    const [press] = useState(() => followPress('local_evidencehub/datareport:fold'));

    // Captured, so a handler that stops the event hides no press.
    useEffect(() => {
        press.listeners.forEach(([type, listener]) => document.addEventListener(type, listener, true));

        return () => {
            press.listeners.forEach(([type, listener]) => document.removeEventListener(type, listener, true));
            press.stop();
        };
    }, [press]);

    // A press outside the bar closes the open layer.
    useEffect(() => {
        if (layer === null) {
            return undefined;
        }
        /**
         * Close the layer on a press outside the bar.
         *
         * @param {object} event The pointer event.
         * @returns {void}
         */
        const outside = (event: MouseEvent): void => {
            if (root.current && !root.current.contains(event.target as Node)) {
                setLayer(null);
            }
        };
        document.addEventListener('mousedown', outside);

        return () => document.removeEventListener('mousedown', outside);
    }, [layer]);

    // The open menu takes the focus on its chosen item, or its first.
    useEffect(() => {
        if (layer === null || layer === 'filters') {
            return;
        }
        const menu = root.current?.querySelector<HTMLElement>(`#${CSS.escape(uid + layer)}`);
        const item = menu?.querySelector<HTMLElement>('[aria-checked="true"]:not([aria-disabled="true"])')
            ?? menu?.querySelector<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])');
        item?.focus();
    }, [layer, uid]);

    // The opened field takes the focus; the field closed by Escape gives it back to the search button.
    useEffect(() => {
        if (searchopen) {
            searchinput.current?.focus();
        } else if (refocus.current) {
            refocus.current = false;
            searchbutton.current?.focus();
        }
    }, [searchopen]);

    // A chip that goes hands the focus to the one that takes its place, or to the Filters button: never to the page.
    useEffect(() => {
        const gone = leaving.current;
        if (gone === null || gone.element.isConnected) {
            return;
        }
        leaving.current = null;
        const left = chiprow.current?.querySelectorAll<HTMLElement>('.local-evidencehub-rview-chip');
        (left?.[gone.at] ?? triggers.current.filters)?.focus();
    });

    // Typing `/` anywhere but in a field opens the search, or moves the focus into the open one, while the
    // bar is on screen.
    useEffect(() => {
        /**
         * Open or focus the search on `/`.
         *
         * @param {object} event The keyboard event, on the document.
         * @returns {void}
         */
        const slash = (event: globalThis.KeyboardEvent): void => {
            if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) {
                return;
            }
            const focused = document.activeElement as HTMLElement | null;
            if (focused && (focused.isContentEditable || focused.closest('input, textarea, select'))) {
                return;
            }
            const rect = root.current?.getBoundingClientRect();
            if (!rect || rect.width === 0 || rect.bottom <= 0 || rect.top >= window.innerHeight) {
                return;
            }
            event.preventDefault();
            if (searchopen) {
                searchinput.current?.focus();
            } else {
                setLayer(null);
                setSearchopen(true);
            }
        };
        document.addEventListener('keydown', slash);

        return () => document.removeEventListener('keydown', slash);
    }, [searchopen]);

    /**
     * Open a layer, or close it when it is the open one.
     *
     * @param {string} which The layer.
     * @returns {void}
     */
    const toggle = (which: Layer): void => setLayer(layer === which ? null : which);

    /**
     * Note the control of the chips' row pressed, before what it does takes it away.
     *
     * @param {HTMLElement} element The control.
     * @param {number} at Which chip it is; past the last for one that is none.
     * @returns {void}
     */
    const leave = (element: HTMLElement, at: number): void => {
        leaving.current = {element, at};
    };

    /**
     * Close the search field, leaving its text in force.
     *
     * @param {boolean} back Whether the focus goes back to the search button.
     * @returns {void}
     */
    const closeSearch = (back: boolean): void => {
        refocus.current = back;
        setSearchopen(false);
    };

    /**
     * Escape closes the open layer and gives the focus back to its button; with no layer open, it closes
     * the open search from any control of the bar (the field handles its own Escape first).
     *
     * @param {object} event The keyboard event.
     * @returns {void}
     */
    const escape = (event: KeyboardEvent<HTMLDivElement>): void => {
        if (event.key !== 'Escape' || event.defaultPrevented) {
            return;
        }
        if (layer !== null) {
            event.preventDefault();
            const trigger = triggers.current[layer];
            setLayer(null);
            trigger?.focus();
        } else if (searchopen) {
            event.preventDefault();
            closeSearch(true);
        }
    };

    const searched = props.search.trim().length >= props.searchmin;
    // The text in force is a chip once the field is closed; while it is open, the field says it.
    const searchchip = searched && !searchopen;
    const chipcount = chips.length + (searchchip ? 1 : 0);

    /**
     * One icon button of the capsule.
     *
     * @param {string} which The layer it opens.
     * @param {string} icon The icon's name.
     * @param {string} name The button's accessible name.
     * @param {object|null} extra What follows the icon: a chevron or the loud counter.
     * @param {boolean} held Whether it opens nothing for now; it keeps its place.
     * @returns {object} The button.
     */
    const iconbutton = (which: Layer, icon: string, name: string, extra: ReactElement | null, held = false): ReactElement => (
        <button
            type="button"
            className="local-evidencehub-rview-iconbtn"
            aria-label={name}
            data-local-evidencehub-tip={name}
            aria-haspopup={which === 'filters' ? 'dialog' : 'menu'}
            aria-expanded={layer === which && !held}
            aria-disabled={held || undefined}
            aria-controls={uid + which}
            ref={(element) => {
                triggers.current[which ?? ''] = element;
            }}
            onClick={() => (held ? undefined : toggle(which))}
        >
            <Icon name={icon} />
            {extra}
        </button>
    );

    const viewicon = {auto: 'auto', table: 'table', cards: 'cards'}[props.view];
    const chevron = <Icon name="chevron" className="local-evidencehub-rview-chevron" />;
    // Every chip but the search's is a filter in force: their number is the Filters button's counter.
    const filtersname = chips.length > 0 ? fill(labels.filterson, num(chips.length)) : labels.filters;
    const badge = chips.length > 0
        ? <span className="local-evidencehub-rview-badge" aria-hidden="true">{num(chips.length)}</span>
        : null;
    const viewchoices = ([['auto', labels.viewauto, labels.viewautohint], ['table', labels.table, ''],
        ['cards', labels.cards, '']] as [ViewMode, string, string][]).filter(([value]) => props.views.includes(value));
    const barclass = 'local-evidencehub-rview-bar'
        + (props.narrow ? ' local-evidencehub-rview-bar--narrow' : '')
        + (searchopen ? ' local-evidencehub-rview-bar--searching' : '');

    return (
        <div className={barclass} data-region="local-evidencehub-bar" ref={root} onKeyDown={escape}>
            <Segmented
                label={labels.scope}
                value={props.scope}
                options={props.scopes}
                onChange={props.onScope}
            />
            <span className="local-evidencehub-rview-bar-spacer" />
            {/* The row of controls: the panel and, at the narrow step, the menus hang under it. */}
            <div className="local-evidencehub-rview-bar-controls">
                <div className="local-evidencehub-rview-bar-cluster">
                    <span className="local-evidencehub-rview-bar-count" data-region="local-evidencehub-total" aria-live="polite">
                        <Count labels={labels} total={props.total} narrow={props.narrow} />
                    </span>
                    <div className="local-evidencehub-rview-capsule">
                        {iconbutton('filters', 'filter', filtersname, badge)}
                        <div className="local-evidencehub-rview-anchor">
                            {iconbutton('columns', 'columns', labels.columns, chevron)}
                            <div
                                className="local-evidencehub-rview-menu"
                                id={uid + 'columns'}
                                role="menu"
                                aria-label={labels.columns}
                                hidden={layer !== 'columns'}
                                onKeyDown={menuKeys}
                            >
                                <SetItems heading={labels.presets} sets={props.sets} onSet={props.onSet} />
                                {columns.map((column) => (
                                    column.fixed ? (
                                        <div
                                            key={column.key}
                                            className="local-evidencehub-rview-menu-item"
                                            role="menuitemcheckbox"
                                            aria-checked="true"
                                            aria-disabled="true"
                                            tabIndex={-1}
                                        >
                                            <span className="local-evidencehub-rview-box" aria-hidden="true">
                                                <Icon name="tick" />
                                            </span>
                                            <span className="local-evidencehub-rview-menu-label">{column.title}</span>
                                            <span className="local-evidencehub-rview-menu-hint">{labels.always}</span>
                                        </div>
                                    ) : (
                                        <button
                                            key={column.key}
                                            type="button"
                                            className="local-evidencehub-rview-menu-item"
                                            role="menuitemcheckbox"
                                            aria-checked={column.active}
                                            tabIndex={-1}
                                            onClick={() => props.onColumn(column.key, !column.active)}
                                        >
                                            <span className="local-evidencehub-rview-box" aria-hidden="true">
                                                <Icon name="tick" />
                                            </span>
                                            <span className="local-evidencehub-rview-menu-label">{column.title}</span>
                                        </button>
                                    )
                                ))}
                                <div className="local-evidencehub-rview-menu-sep" role="separator" />
                                <button
                                    type="button"
                                    className="local-evidencehub-rview-menu-item"
                                    role="menuitem"
                                    tabIndex={-1}
                                    aria-disabled={props.usedefault}
                                    onClick={() => {
                                        if (!props.usedefault) {
                                            props.onDefaultColumns();
                                        }
                                    }}
                                >
                                    <Icon name="columns" />
                                    <span className="local-evidencehub-rview-menu-label">{labels.defaultcolumns}</span>
                                </button>
                                <button
                                    type="button"
                                    className="local-evidencehub-rview-menu-item"
                                    role="menuitem"
                                    tabIndex={-1}
                                    aria-disabled={!props.haswidths}
                                    onClick={() => {
                                        if (props.haswidths) {
                                            props.onResetWidths();
                                        }
                                    }}
                                >
                                    <Icon name="reset" />
                                    <span className="local-evidencehub-rview-menu-label">{labels.resetwidths}</span>
                                </button>
                            </div>
                        </div>
                        <div className="local-evidencehub-rview-anchor">
                            {iconbutton('view', viewicon, labels.view, chevron)}
                            <div
                                className="local-evidencehub-rview-menu"
                                id={uid + 'view'}
                                role="menu"
                                aria-label={labels.view}
                                hidden={layer !== 'view'}
                                onKeyDown={menuKeys}
                            >
                                {viewchoices.map(([value, label, hint]) => (
                                    <button
                                        key={value}
                                        type="button"
                                        className="local-evidencehub-rview-menu-item"
                                        role="menuitemradio"
                                        aria-checked={props.view === value}
                                        tabIndex={-1}
                                        onClick={() => {
                                            props.onView(value);
                                            setLayer(null);
                                            triggers.current.view?.focus();
                                        }}
                                    >
                                        <Icon name={value} />
                                        <span className="local-evidencehub-rview-menu-label">{label}</span>
                                        {hint !== '' ? <span className="local-evidencehub-rview-menu-hint">{hint}</span> : null}
                                        <Icon name="tick" className="local-evidencehub-rview-tick" />
                                    </button>
                                ))}
                                <ViewLinks links={props.viewlinks ?? []} tableurl={props.tableurl} label={labels.coretable} />
                            </div>
                        </div>
                        {props.downloads.length > 0 || props.downloadheld ? (
                            <div className="local-evidencehub-rview-anchor">
                                {iconbutton('download', 'download', labels.download, chevron, props.downloadheld)}
                                <div
                                    className="local-evidencehub-rview-menu"
                                    id={uid + 'download'}
                                    role="menu"
                                    aria-label={labels.download}
                                    hidden={layer !== 'download' || props.downloadheld}
                                    onKeyDown={menuKeys}
                                >
                                    {props.downloads.map((link) => (
                                        <a
                                            key={link.key}
                                            className="local-evidencehub-rview-menu-item"
                                            role="menuitem"
                                            tabIndex={-1}
                                            href={link.href}
                                        >
                                            <Icon name="download" />
                                            <span className="local-evidencehub-rview-menu-label">{link.label}</span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
                <div className="local-evidencehub-rview-capsule local-evidencehub-rview-searchcap">
                    {searchopen ? (
                        <span className="local-evidencehub-rview-search">
                            {props.searching && searched
                                ? <span className="local-evidencehub-rview-spin" aria-hidden="true" />
                                : <Icon name="search" />}
                            <input
                                ref={searchinput}
                                type="search"
                                aria-label={labels.search}
                                placeholder={labels.search}
                                autoComplete="off"
                                value={props.search}
                                onChange={(event) => props.onSearch(event.target.value)}
                                onKeyDown={(event) => {
                                    if (event.key === 'Escape') {
                                        // Before the browser empties a search field on the same key: Escape
                                        // closes the field whatever it holds, the text staying in force.
                                        event.preventDefault();
                                        closeSearch(true);
                                    }
                                }}
                                // A fold that still waits for an earlier press would close it again.
                                onFocus={press.forget}
                                onBlur={() => {
                                    if (props.search === '') {
                                        press.afterPress(() => closeSearch(false));
                                    }
                                }}
                            />
                            {props.search !== '' ? (
                                // The eraser keeps the field's focus on a press: it clears the text and the
                                // field stays open.
                                <button
                                    type="button"
                                    className="local-evidencehub-rview-eraser"
                                    aria-label={labels.cleartext}
                                    data-local-evidencehub-tip={labels.cleartext}
                                    onMouseDown={(event) => event.preventDefault()}
                                    onClick={() => {
                                        props.onSearch('');
                                        searchinput.current?.focus();
                                    }}
                                >
                                    <Icon name="eraser" />
                                </button>
                            ) : null}
                        </span>
                    ) : (
                        <button
                            ref={searchbutton}
                            type="button"
                            className="local-evidencehub-rview-iconbtn"
                            aria-label={labels.search}
                            data-local-evidencehub-tip={labels.search}
                            onClick={() => {
                                setLayer(null);
                                setSearchopen(true);
                            }}
                        >
                            <Icon name="search" />
                        </button>
                    )}
                </div>

                <FilterPanel
                    labels={labels}
                    id={uid + 'filters'}
                    hidden={layer !== 'filters'}
                    facets={props.facets}
                    values={props.values}
                    total={props.total}
                    note={props.panelnote}
                    onChange={props.onFacet}
                    onClear={props.onClearFilters}
                    onShow={() => {
                        setLayer(null);
                        triggers.current.filters?.focus();
                    }}
                />
            </div>

            <div
                ref={chiprow}
                className="local-evidencehub-rview-chips"
                data-region="local-evidencehub-chips"
                hidden={chipcount === 0 && !props.aside}
            >
                {chips.map((chip, at) => (
                    <button
                        key={chip.key}
                        type="button"
                        className="local-evidencehub-rview-chip"
                        aria-label={fill(labels.removefilter, chip.text)}
                        onClick={(event) => {
                            leave(event.currentTarget, at);
                            props.onRemoveChip(chip.key);
                        }}
                    >
                        <span>{chip.text}</span>
                        <Icon name="close" />
                    </button>
                ))}
                {searchchip ? (
                    <button
                        type="button"
                        className="local-evidencehub-rview-chip"
                        aria-label={fill(labels.removefilter, fill(labels.searchchip, props.search.trim()))}
                        onClick={(event) => {
                            leave(event.currentTarget, chips.length);
                            props.onSearch('');
                        }}
                    >
                        <span>{fill(labels.searchchip, props.search.trim())}</span>
                        <Icon name="close" />
                    </button>
                ) : null}
                {chipcount > 1 ? (
                    <button
                        type="button"
                        className="local-evidencehub-rview-clearall"
                        onClick={(event) => {
                            leave(event.currentTarget, chipcount);
                            props.onClearAll();
                            setSearchopen(false);
                        }}
                    >
                        {labels.clearall}
                    </button>
                ) : null}
                {props.aside ?? null}
            </div>
        </div>
    );
};
