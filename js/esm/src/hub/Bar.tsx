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
 * The hub's filter bar: the kit's bar with the hub's facts and nouns.
 *
 * The scope is "Needs attention" (every status but compliant, the default) or "All", each with its count
 * from the summary (decision 3). Filters draws the report's facets, which live in core's store
 * (core_reportbuilder_set_filters, filters.ts): status, cohort, competency, type of evidence, verification
 * and "Valid until", each option with the pairs it would list under every other criterion in force. Under them,
 * "Accounts" ("Active only" or "Include suspended"), which is not a stored filter but the reader's preference
 * (decision 5), so it makes no chip and Filters does not count it, and a note leading to core's table view for
 * the filter the panel does not draw (the worker's name). A filter whose value the panel does not offer shows as a
 * chip that removes it. Columns starts with the two sets (Validity, Deciding evidence), the worker and the
 * competency always shown. View is Automatic, Table or Cards, then the matrix (in the same scope) and core's table
 * view. Download is a menu of the site's enabled formats, each a link to index.php's download branch with the
 * scope, the search and the sort in force, so the file holds what the list shows; the report applies the stored
 * filters and the columns itself. It is offered only once rows have arrived and while there are any, and held while
 * a choice is not stored, when the file would be of other rows. No More menu: the dossiers are the dock's (the
 * selection variant).
 *
 * @module     local_evidencehub/hub/Bar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {ReactElement} from 'react';
import {barColumns, barView, facetChanges, singleValues} from '../datareport/barprops';
import {FilterBar, Segmented} from '../kit';
import type {BarAssets, Chip, Facet, Link} from '../kit';
import {COHORT_FILTER, COMPETENCY_FILTER, choosable, chosen, chosenLabel} from './filters';
import type {Column, Filter, Format, Preset, Scope, SummaryAnswer, ViewMode} from './types';

type BarProps = {
    labels: Record<string, string>,
    assets: BarAssets,
    narrow: boolean,
    scope: Scope,
    summary: SummaryAnswer | null,
    total: number | null,
    filters: Filter[],
    columns: Column[],
    presets: Preset[],
    usedefault: boolean,
    haswidths: boolean,
    suspended: boolean,
    view: ViewMode,
    search: string,
    searchmin: number,
    searching: boolean,
    matrixurl: string,
    tableurl: string,
    /** Index.php's download branch with the context, the template and the sesskey; '' offers no download. */
    downloadurl: string,
    formats: Format[],
    /** The search in force (as the rows were read with it), the sort and its direction. */
    appliedsearch: string,
    sort: string,
    direction: '' | 'asc' | 'desc',
    /** Whether there are rows to download: they have arrived and there are some. */
    downloadable: boolean,
    /** Whether the server would send other rows for now: a filter or the accounts chosen are not stored. */
    downloadheld: boolean,
    onScope: (scope: Scope) => void,
    onSearch: (text: string) => void,
    onFilter: (filter: Filter, value: string) => void,
    onRemoveFilter: (filter: Filter) => void,
    onClearFilters: () => void,
    onClearAll: () => void,
    onAccounts: (suspended: boolean) => void,
    onColumn: (key: string, on: boolean) => void,
    onPreset: (preset: Preset) => void,
    onDefaultColumns: () => void,
    onResetWidths: () => void,
    onView: (view: ViewMode) => void,
};

/**
 * A Columns set's name, by the literal key of each (a label is never looked up by a computed name).
 *
 * @param {object} labels The strings.
 * @param {string} name The set's name (reportengine::PRESETS).
 * @returns {string} Its label.
 */
const presetLabel = (labels: Record<string, string>, name: string): string => {
    switch (name) {
        case 'validity':
            return labels.presetvalidity;
        case 'evidence':
            return labels.presetevidence;
        default:
            return name;
    }
};

/**
 * A searched list's words where they name what it lists; the bar's own elsewhere.
 *
 * @param {object} labels The strings.
 * @param {string} name The filter's name.
 * @returns {object|undefined} The search's label and the line for no match.
 */
const finder = (labels: Record<string, string>, name: string): Facet['find'] => {
    switch (name) {
        case COHORT_FILTER:
            return {label: labels.searchcohorts, nomatch: labels.nocohortmatch};
        case COMPETENCY_FILTER:
            return {label: labels.searchcompetencies, nomatch: labels.nocompetencymatch};
        default:
            return undefined;
    }
};

/**
 * A report filter as a facet of the panel.
 *
 * @param {object} labels The strings.
 * @param {object} filter The filter, one the panel draws.
 * @returns {object} The facet.
 */
const facet = (labels: Record<string, string>, filter: Filter): Facet => ({
    key: filter.name,
    label: filter.title,
    kind: 'single',
    // A count of -1 is "not counted".
    options: filter.options.map((option) => (option.count < 0 ? {value: option.value, label: option.label} : option)),
    find: finder(labels, filter.name),
});

/**
 * The matrix's address for the scope in force: its own default is the pairs needing attention, as here.
 *
 * @param {string} url The matrix's address, with the context and the template.
 * @param {string} scope The scope in force.
 * @returns {string} The address.
 */
const matrixHref = (url: string, scope: Scope): string => (scope === 'all' ? `${url}&scope=all` : url);

/**
 * The criteria of the download link: the scope, the search in force and the sort, as index.php's download branch reads
 * them; the stored filters and the columns are the report's own.
 *
 * @param {string} scope The scope in force.
 * @param {string} search The search in force, or ''.
 * @param {string} sort The column key sorted by, or '' for the report's own order.
 * @param {string} direction asc or desc.
 * @returns {string} The query string's added part, encoded.
 */
const downloadQuery = (scope: Scope, search: string, sort: string, direction: string): string => {
    const query = new URLSearchParams({scope});
    if (search !== '') {
        query.set('search', search);
    }
    if (sort !== '') {
        query.set('sort', sort);
        query.set('dir', direction === 'desc' ? 'desc' : 'asc');
    }

    return query.toString();
};

/**
 * The panel's "Accounts" group: a preference, not a stored filter, drawn under the facets.
 *
 * @param {object} props The strings, whether suspended accounts are listed and what a change does.
 * @returns {object} The group.
 */
const Accounts = ({labels, suspended, onAccounts}: {labels: Record<string, string>, suspended: boolean,
        onAccounts: (suspended: boolean) => void}): ReactElement => (
    <div className="local-evidencehub-accounts" data-region="local-evidencehub-accounts">
        <div className="local-evidencehub-accounts-head">{labels.accounts}</div>
        <Segmented
            label={labels.accounts}
            value={suspended ? 'all' : 'active'}
            cells={[{value: 'active', label: labels.activeonly}, {value: 'all', label: labels.includesuspended}]}
            onChange={(value) => {
                if ((value === 'all') !== suspended) {
                    onAccounts(value === 'all');
                }
            }}
        />
    </div>
);

/**
 * The bar.
 *
 * @param {object} props See BarProps.
 * @returns {object} The bar.
 */
export const Bar = (props: BarProps): ReactElement => {
    const {labels, assets, filters, summary} = props;
    const panelfilters = filters.filter(choosable);
    const values = singleValues(panelfilters.map((filter) => [filter.name, chosenLabel(filter) === '' ? '' : chosen(filter)]));
    // What the panel cannot say: a filter set in the table view, or a value the panel does not offer.
    const chips: Chip[] = filters.filter((filter) => filter.applied && !values[filter.name]).map((filter) => ({
        key: filter.name,
        text: filter.title,
        /**
         * Release the filter.
         *
         * @returns {void}
         */
        onRemove: () => props.onRemoveFilter(filter),
    }));

    const query = downloadQuery(props.scope, props.appliedsearch, props.sort, props.direction);
    const downloads: Link[] = props.downloadable && props.downloadurl !== '' ? props.formats.map((format) => ({
        label: format.label,
        href: `${props.downloadurl}&${query}&download=${encodeURIComponent(format.value)}`,
    })) : [];
    const links: Link[] = [{label: labels.coretable, href: props.tableurl}];
    if (props.matrixurl !== '') {
        links.unshift({label: labels.matrix, href: matrixHref(props.matrixurl, props.scope), icon: 'matrix'});
    }

    return (
        <FilterBar
            id="local-evidencehub-hubbar"
            label={labels.bar}
            assets={assets}
            words={{things: labels.things, thingsOne: labels.thing}}
            narrow={props.narrow}
            count={{total: props.total}}
            scope={{
                label: labels.scope,
                value: props.scope,
                cells: [
                    {value: 'attention', label: labels.attention, count: summary?.attention},
                    {value: 'all', label: labels.all, count: summary?.pairs},
                ],
                onChange: props.onScope as (scope: string) => void,
            }}
            facets={panelfilters.map((filter) => facet(labels, filter))}
            values={values}
            onFacets={(next) => facetChanges(values, next).forEach(([name, value]) => {
                const filter = filters.find((entry) => entry.name === name);
                if (filter && value === '') {
                    props.onRemoveFilter(filter);
                } else if (filter) {
                    props.onFilter(filter, value);
                }
            })}
            panelNote={(
                <>
                    <Accounts labels={labels} suspended={props.suspended} onAccounts={props.onAccounts} />
                    {panelfilters.length < filters.length ? (
                        <>{labels.morefiltershelp}{' '}<a href={props.tableurl}>{labels.morefilters}</a></>
                    ) : null}
                </>
            )}
            extraChips={chips}
            columns={barColumns(props, (name) => presetLabel(labels, name))}
            view={barView(props.view, links, props.onView)}
            downloads={props.downloadheld ? [] : downloads}
            downloadsHeld={props.downloadheld && downloads.length > 0}
            search={{
                value: props.search,
                min: props.searchmin,
                placeholder: labels.search,
                busy: props.searching,
                onChange: props.onSearch,
            }}
            onClearFilters={props.onClearFilters}
            onClearAll={props.onClearAll}
        />
    );
};
