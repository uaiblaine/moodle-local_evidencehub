var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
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
import { barColumns, barView, facetChanges, singleValues } from "../datareport/barprops";
import { FilterBar, Segmented } from "../kit";
import { COHORT_FILTER, COMPETENCY_FILTER, choosable, chosen, chosenLabel } from "./filters";
const presetLabel = /* @__PURE__ */ __name((labels, name) => {
  switch (name) {
    case "validity":
      return labels.presetvalidity;
    case "evidence":
      return labels.presetevidence;
    default:
      return name;
  }
}, "presetLabel");
const finder = /* @__PURE__ */ __name((labels, name) => {
  switch (name) {
    case COHORT_FILTER:
      return { label: labels.searchcohorts, nomatch: labels.nocohortmatch };
    case COMPETENCY_FILTER:
      return { label: labels.searchcompetencies, nomatch: labels.nocompetencymatch };
    default:
      return void 0;
  }
}, "finder");
const facet = /* @__PURE__ */ __name((labels, filter) => ({
  key: filter.name,
  label: filter.title,
  kind: "single",
  // A count of -1 is "not counted".
  options: filter.options.map((option) => option.count < 0 ? { value: option.value, label: option.label } : option),
  find: finder(labels, filter.name)
}), "facet");
const matrixHref = /* @__PURE__ */ __name((url, scope) => scope === "all" ? `${url}&scope=all` : url, "matrixHref");
const downloadQuery = /* @__PURE__ */ __name((scope, search, sort, direction) => {
  const query = new URLSearchParams({ scope });
  if (search !== "") {
    query.set("search", search);
  }
  if (sort !== "") {
    query.set("sort", sort);
    query.set("dir", direction === "desc" ? "desc" : "asc");
  }
  return query.toString();
}, "downloadQuery");
const Accounts = /* @__PURE__ */ __name(({ labels, suspended, onAccounts }) => /* @__PURE__ */ jsxDEV("div", { className: "local-evidencehub-accounts", "data-region": "local-evidencehub-accounts", children: [
  /* @__PURE__ */ jsxDEV("div", { className: "local-evidencehub-accounts-head", children: labels.accounts }, void 0, false, {
    fileName: "public/local/evidencehub/js/esm/src/hub/Bar.tsx",
    lineNumber: 183,
    columnNumber: 9
  }),
  /* @__PURE__ */ jsxDEV(
    Segmented,
    {
      label: labels.accounts,
      value: suspended ? "all" : "active",
      cells: [{ value: "active", label: labels.activeonly }, { value: "all", label: labels.includesuspended }],
      onChange: (value) => {
        if (value === "all" !== suspended) {
          onAccounts(value === "all");
        }
      }
    },
    void 0,
    false,
    {
      fileName: "public/local/evidencehub/js/esm/src/hub/Bar.tsx",
      lineNumber: 184,
      columnNumber: 9
    }
  )
] }, void 0, true, {
  fileName: "public/local/evidencehub/js/esm/src/hub/Bar.tsx",
  lineNumber: 182,
  columnNumber: 5
}), "Accounts");
const Bar = /* @__PURE__ */ __name((props) => {
  const { labels, assets, filters, summary } = props;
  const panelfilters = filters.filter(choosable);
  const values = singleValues(panelfilters.map((filter) => [filter.name, chosenLabel(filter) === "" ? "" : chosen(filter)]));
  const chips = filters.filter((filter) => filter.applied && !values[filter.name]).map((filter) => ({
    key: filter.name,
    text: filter.title,
    /**
     * Release the filter.
     *
     * @returns {void}
     */
    onRemove: /* @__PURE__ */ __name(() => props.onRemoveFilter(filter), "onRemove")
  }));
  const query = downloadQuery(props.scope, props.appliedsearch, props.sort, props.direction);
  const downloads = props.downloadable && props.downloadurl !== "" ? props.formats.map((format) => ({
    label: format.label,
    href: `${props.downloadurl}&${query}&download=${encodeURIComponent(format.value)}`
  })) : [];
  const links = [{ label: labels.coretable, href: props.tableurl }];
  if (props.matrixurl !== "") {
    links.unshift({ label: labels.matrix, href: matrixHref(props.matrixurl, props.scope), icon: "matrix" });
  }
  return /* @__PURE__ */ jsxDEV(
    FilterBar,
    {
      id: "local-evidencehub-hubbar",
      label: labels.bar,
      assets,
      words: { things: labels.things, thingsOne: labels.thing },
      narrow: props.narrow,
      count: { total: props.total },
      scope: {
        label: labels.scope,
        value: props.scope,
        cells: [
          { value: "attention", label: labels.attention, count: summary?.attention },
          { value: "all", label: labels.all, count: summary?.pairs }
        ],
        onChange: props.onScope
      },
      facets: panelfilters.map((filter) => facet(labels, filter)),
      values,
      onFacets: (next) => facetChanges(values, next).forEach(([name, value]) => {
        const filter = filters.find((entry) => entry.name === name);
        if (filter && value === "") {
          props.onRemoveFilter(filter);
        } else if (filter) {
          props.onFilter(filter, value);
        }
      }),
      panelNote: /* @__PURE__ */ jsxDEV(Fragment, { children: [
        /* @__PURE__ */ jsxDEV(Accounts, { labels, suspended: props.suspended, onAccounts: props.onAccounts }, void 0, false, {
          fileName: "public/local/evidencehub/js/esm/src/hub/Bar.tsx",
          lineNumber: 258,
          columnNumber: 21
        }),
        panelfilters.length < filters.length ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
          labels.morefiltershelp,
          " ",
          /* @__PURE__ */ jsxDEV("a", { href: props.tableurl, children: labels.morefilters }, void 0, false, {
            fileName: "public/local/evidencehub/js/esm/src/hub/Bar.tsx",
            lineNumber: 260,
            columnNumber: 56
          })
        ] }, void 0, true, {
          fileName: "public/local/evidencehub/js/esm/src/hub/Bar.tsx",
          lineNumber: 260,
          columnNumber: 25
        }) : null
      ] }, void 0, true, {
        fileName: "public/local/evidencehub/js/esm/src/hub/Bar.tsx",
        lineNumber: 257,
        columnNumber: 17
      }),
      extraChips: chips,
      columns: barColumns(props, (name) => presetLabel(labels, name)),
      view: barView(props.view, links, props.onView),
      downloads: props.downloadheld ? [] : downloads,
      downloadsHeld: props.downloadheld && downloads.length > 0,
      search: {
        value: props.search,
        min: props.searchmin,
        placeholder: labels.search,
        busy: props.searching,
        onChange: props.onSearch
      },
      onClearFilters: props.onClearFilters,
      onClearAll: props.onClearAll
    },
    void 0,
    false,
    {
      fileName: "public/local/evidencehub/js/esm/src/hub/Bar.tsx",
      lineNumber: 230,
      columnNumber: 9
    }
  );
}, "Bar");
export {
  Bar
};
//# sourceMappingURL=Bar.dev.js.map
