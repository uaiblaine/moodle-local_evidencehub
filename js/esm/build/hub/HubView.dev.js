var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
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
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { rememberView, storedView, useNarrow } from "../datareport/layout";
import { Pager } from "../datareport/Pager";
import { hold } from "../datareport/pending";
import { RowsRegion } from "../datareport/Rows";
import { fill } from "../datareport/str";
import { inspect } from "./amd";
import { Band } from "./Band";
import { Bar } from "./Bar";
import { Cards } from "./Cards";
import { SIZING } from "./cells";
import { Dock } from "./Dock";
import { exportDossiers } from "./export";
import { COMPETENCY_FILTER, STATUS_FILTER, allValues, chosen as chosenValue, withChoice, without } from "./filters";
import { Grid } from "./Grid";
import { getRows, getSummary, resetFilters, setFilters, setPreference } from "./repository";
const SEARCH_DELAY = 300;
const WIDTH_DELAY = 500;
const POST_GUARD = 3e3;
const VIEW_KEY = "local_evidencehub_hub_view";
const SKELETON_COLUMNS = ["worker", "competency", "status", "expiry", "count", "type", "issuer"];
const FILTERS = "local_evidencehub/hub:filters";
const PREFERENCE = "local_evidencehub/hub:preference";
const NOTHING = { rows: false, facets: false, band: false };
const EVERYTHING = { rows: true, facets: true, band: true };
const widthList = /* @__PURE__ */ __name((map) => Object.entries(map).map(([key, width]) => ({ key, width })), "widthList");
const gridOf = /* @__PURE__ */ __name((usedefault, chosen, widths) => {
  const list = widthList(widths);
  if (usedefault && list.length === 0) {
    return { usedefault: true, columns: [], widths: [] };
  }
  return { usedefault: false, columns: chosen, widths: list };
}, "gridOf");
const withAsked = /* @__PURE__ */ __name((answer, asked) => {
  if (answer === null) {
    return null;
  }
  const { columns: grid, suspended } = asked;
  const preference = { ...answer.preference, suspended: suspended ?? answer.preference.suspended };
  if (grid === void 0) {
    return { ...answer, preference };
  }
  const keys = new Set(grid.keys);
  return {
    ...answer,
    columns: answer.columns.map((column) => column.fixed ? column : { ...column, active: keys.has(column.key) }),
    presets: answer.presets.map((entry) => {
      const offered = entry.columns.filter((key) => answer.columns.some((column) => column.key === key));
      return { ...entry, active: offered.length === keys.size && offered.every((key) => keys.has(key)) };
    }),
    preference: { ...preference, usedefault: grid.usedefault, columns: grid.usedefault ? [] : grid.keys }
  };
}, "withAsked");
const drawnFilters = /* @__PURE__ */ __name((asked, rows, counted) => (asked ?? rows?.filters ?? []).map((filter) => counted[filter.name] ? { ...filter, options: counted[filter.name].options } : filter), "drawnFilters");
const settingsOf = /* @__PURE__ */ __name((rows) => rows === null ? { allcolumns: [], usedefault: true, suspended: false, candecide: false } : {
  allcolumns: rows.columns,
  usedefault: rows.preference.usedefault,
  suspended: rows.preference.suspended,
  candecide: rows.candecide
}, "settingsOf");
const listFacts = /* @__PURE__ */ __name((rows, filters) => {
  const statusfilter = filters.find((filter) => filter.name === STATUS_FILTER && filter.applied);
  return {
    downloadable: rows !== null && rows.total > 0,
    chosenstatus: statusfilter ? chosenValue(statusfilter) : ""
  };
}, "listFacts");
const regionFacts = /* @__PURE__ */ __name((labels, rows, unread, unsaved) => ({
  loaded: rows !== null && !(unread && rows.total === 0),
  total: rows?.total ?? 0,
  problem: unsaved ? labels.saveerror : labels.loaderror
}), "regionFacts");
const isNarrowed = /* @__PURE__ */ __name((filters, query) => filters.some((filter) => filter.applied) || query.search !== "" || query.scope !== "all", "isNarrowed");
const HubView = /* @__PURE__ */ __name((props) => {
  const { labels, reportid } = props;
  const target = useMemo(
    () => ({ contextid: props.contextid, templateid: props.templateid }),
    [props.contextid, props.templateid]
  );
  const root = useRef(null);
  const narrow = useNarrow(root);
  const [view, setViewState] = useState(() => storedView(VIEW_KEY));
  const initial = {
    scope: "attention",
    search: "",
    page: 0,
    perpage: props.perpage,
    sort: "",
    direction: "asc"
  };
  const query = useRef(initial);
  const [current, setCurrent] = useState(initial);
  const [searchtext, setSearchtext] = useState("");
  const [answered, setAnswered] = useState(null);
  const [rowsloading, setRowsloading] = useState(true);
  const [rowserror, setRowserror] = useState(false);
  const [unread, setUnread] = useState(false);
  const [summary, setSummary] = useState(null);
  const [bandloading, setBandloading] = useState(true);
  const [banderror, setBanderror] = useState(false);
  const [writing, setWriting] = useState(false);
  const [bandwriting, setBandwriting] = useState(false);
  const writes = useRef(0);
  const owed = useRef(NOTHING);
  const queue = useRef(Promise.resolve());
  const queued = useRef(0);
  const newest = useRef({});
  const failed = useRef({});
  const [unsaved, setUnsaved] = useState(false);
  const [misfit, setMisfit] = useState(false);
  const [outdated, setOutdated] = useState(false);
  const wanted = useRef(null);
  const [asked, setAsked] = useState(null);
  const gridasked = useRef({});
  const [grid, setGrid] = useState({});
  const rows = useMemo(() => withAsked(answered, grid), [answered, grid]);
  const [widths, setWidthsState] = useState({});
  const widthsnow = useRef({});
  const [counted, setCounted] = useState({});
  const [selected, setSelected] = useState(() => /* @__PURE__ */ new Set());
  const [posting, setPosting] = useState(false);
  const ids = useRef(/* @__PURE__ */ new Map());
  const rowsseq = useRef(0);
  const bandseq = useRef(0);
  const countsowed = useRef(false);
  const rowshold = useRef(null);
  const bandhold = useRef(null);
  const searchtimer = useRef(null);
  const searchhold = useRef(null);
  const widthsread = useRef(false);
  const widthtimer = useRef(null);
  const widthhold = useRef(null);
  const widthspending = useRef(false);
  const flushref = useRef(() => void 0);
  const posttimer = useRef(null);
  const changed = useRef(null);
  const readAgain = useRef(() => void 0);
  const idOf = useCallback((userid, competencyid) => {
    const key = `${userid}:${competencyid}`;
    let id = ids.current.get(key);
    if (id === void 0) {
      id = ids.current.size + 1;
      ids.current.set(key, id);
    }
    return id;
  }, []);
  const setWidths = useCallback((next) => {
    widthsnow.current = next;
    setWidthsState(next);
  }, []);
  const loadRows = useCallback((what, facets) => {
    const seq = ++rowsseq.current;
    countsowed.current = countsowed.current || facets;
    if (!rowshold.current) {
      rowshold.current = hold("local_evidencehub/hub:rows");
    }
    setRowsloading(true);
    if (Object.keys(failed.current).length === 0) {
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
        query.current = { ...query.current, page: answer.page };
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
      setSelected((before) => {
        const open = new Set(answer.rows.filter((row) => row.selectable).map((row) => idOf(row.userid, row.competencyid)));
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
  const loadBand = useCallback((what) => {
    const seq = ++bandseq.current;
    if (!bandhold.current) {
      bandhold.current = hold("local_evidencehub/hub:band");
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
  const owe = useCallback((what) => {
    owed.current = {
      rows: owed.current.rows || what.rows,
      facets: owed.current.facets || what.facets,
      band: owed.current.band || what.band
    };
  }, []);
  const resend = useCallback((what) => {
    const again = Object.values(failed.current);
    if (again.length === 0) {
      return false;
    }
    owe(what);
    again.forEach((write) => write());
    return true;
  }, [owe]);
  const run = useCallback((change, readband) => {
    query.current = { ...query.current, ...change };
    setCurrent(query.current);
    setSelected(/* @__PURE__ */ new Set());
    const what = { rows: true, facets: readband, band: readband };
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
  useEffect(() => {
    const button = changed.current;
    if (rowsloading || button === null) {
      return;
    }
    changed.current = null;
    if (!button.isConnected && (document.activeElement === null || document.activeElement === document.body)) {
      root.current?.querySelector('[data-region="local-evidencehub-rows"]')?.focus();
    }
  }, [rowsloading, answered]);
  useEffect(() => {
    loadRows(query.current, true);
    loadBand(query.current);
  }, [loadRows, loadBand]);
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
  const setView = /* @__PURE__ */ __name((chosen2) => {
    setViewState(chosen2);
    rememberView(VIEW_KEY, chosen2);
  }, "setView");
  const typed = /* @__PURE__ */ __name((text) => {
    setSearchtext(text);
    if (searchtimer.current !== null) {
      window.clearTimeout(searchtimer.current);
      searchtimer.current = null;
    }
  }, "typed");
  const onSearch = /* @__PURE__ */ __name((text) => {
    typed(text);
    const trimmed = text.trim();
    const applied = trimmed.length >= props.searchmin ? trimmed : "";
    if (applied === query.current.search) {
      searchhold.current?.();
      searchhold.current = null;
      return;
    }
    if (text === "") {
      searchhold.current?.();
      searchhold.current = null;
      run({ search: "", page: 0 }, true);
      return;
    }
    if (!searchhold.current) {
      searchhold.current = hold("local_evidencehub/hub:search");
    }
    searchtimer.current = window.setTimeout(() => {
      searchtimer.current = null;
      run({ search: applied, page: 0 }, true);
      searchhold.current?.();
      searchhold.current = null;
    }, SEARCH_DELAY);
  }, "onSearch");
  const inTurn = /* @__PURE__ */ __name((write) => {
    const turn = queued.current === 0 ? write() : queue.current.then(write);
    queued.current += 1;
    queue.current = turn.catch(() => void 0).then(() => {
      queued.current -= 1;
      return;
    });
    return turn;
  }, "inTurn");
  const noteFailed = /* @__PURE__ */ __name(() => {
    setUnsaved(Object.keys(failed.current).length > 0);
    setMisfit(failed.current[FILTERS] !== void 0 || failed.current[PREFERENCE] !== void 0 && gridasked.current.suspended !== void 0);
  }, "noteFailed");
  const writeThenRead = /* @__PURE__ */ __name((key, write, another) => {
    const again = /* @__PURE__ */ __name(() => writeThenRead(key, write, another), "again");
    const release = hold(key);
    writes.current += 1;
    setWriting(true);
    newest.current[key] = again;
    delete failed.current[key];
    if (Object.keys(failed.current).length === 0) {
      setRowserror(false);
    }
    noteFailed();
    if (rowshold.current !== null) {
      owe({ ...NOTHING, rows: true });
    }
    rowsseq.current += 1;
    if (another) {
      setBandwriting(true);
      setSelected(/* @__PURE__ */ new Set());
      owe({ ...NOTHING, band: bandhold.current !== null });
      bandseq.current += 1;
    }
    inTurn(write).then(() => {
      if (another) {
        query.current = { ...query.current, page: 0 };
        setSelected(/* @__PURE__ */ new Set());
        setOutdated(true);
      }
      owe(another ? EVERYTHING : { ...NOTHING, rows: true });
      return;
    }).catch(() => {
      if (newest.current[key] === again) {
        failed.current[key] = again;
        if (another) {
          setSelected(/* @__PURE__ */ new Set());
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
  }, "writeThenRead");
  const retry = /* @__PURE__ */ __name((what) => {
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
  }, "retry");
  readAgain.current = retry;
  const writeFilters = /* @__PURE__ */ __name((next, write) => {
    wanted.current = next;
    setAsked(next);
    writeThenRead(FILTERS, write, true);
  }, "writeFilters");
  const storeFilters = /* @__PURE__ */ __name((next) => writeFilters(next, () => setFilters(reportid, allValues(next))), "storeFilters");
  const filters = drawnFilters(asked, rows, counted);
  const setChoice = /* @__PURE__ */ __name((name, value) => {
    const filter = filters.find((entry) => entry.name === name);
    if (filter) {
      storeFilters(withChoice(wanted.current ?? filters, filter, value));
    }
  }, "setChoice");
  const { allcolumns, usedefault, suspended, candecide } = settingsOf(rows);
  const chosenkeys = allcolumns.filter((column) => !column.fixed && column.active).map((column) => column.key);
  const sendPreference = /* @__PURE__ */ __name(() => {
    const { columns, suspended: accounts } = gridasked.current;
    const { usedefault: standard, keys } = columns ?? { usedefault, keys: chosenkeys };
    return setPreference(target, gridOf(standard, keys, widthsnow.current), accounts ?? null);
  }, "sendPreference");
  const ask = /* @__PURE__ */ __name((part) => {
    gridasked.current = { ...gridasked.current, ...part };
    setGrid(gridasked.current);
    writeThenRead(PREFERENCE, sendPreference, gridasked.current.suspended !== void 0);
  }, "ask");
  const storeWidths = /* @__PURE__ */ __name(() => {
    const release = hold("local_evidencehub/hub:widths");
    inTurn(sendPreference).catch(() => void 0).finally(release);
  }, "storeWidths");
  const onColumn = /* @__PURE__ */ __name((key, on) => {
    const before = gridasked.current.columns?.keys ?? chosenkeys;
    ask({ columns: { usedefault: false, keys: on ? [...before, key] : before.filter((chosen2) => chosen2 !== key) } });
  }, "onColumn");
  const flushWidths = /* @__PURE__ */ __name(() => {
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
  }, "flushWidths");
  flushref.current = flushWidths;
  const onWidth = /* @__PURE__ */ __name((key, width, defer = false) => {
    const next = { ...widthsnow.current };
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
      widthhold.current = hold("local_evidencehub/hub:width");
    }
    widthtimer.current = window.setTimeout(() => flushref.current(), WIDTH_DELAY);
  }, "onWidth");
  const onPreset = /* @__PURE__ */ __name((preset) => ask({ columns: { usedefault: false, keys: preset.columns } }), "onPreset");
  const onSort = /* @__PURE__ */ __name((key) => {
    const direction = query.current.sort === key && query.current.direction === "asc" ? "desc" : "asc";
    run({ sort: key, direction, page: 0 }, false);
  }, "onSort");
  const onInspect = /* @__PURE__ */ __name((button) => {
    const release = hold("local_evidencehub/hub:inspect");
    inspect(button, props.contextid, props.templateid, () => {
      changed.current = button;
      readAgain.current(EVERYTHING);
    }).finally(release);
  }, "onInspect");
  const list = useMemo(
    () => (rows?.rows ?? []).map((row) => ({ ...row, id: idOf(row.userid, row.competencyid) })),
    [rows, idOf]
  );
  const decides = candecide && props.exportform !== null;
  const others = misfit || outdated && rowserror;
  const locked = new Set(list.filter((row) => others || !row.selectable).map((row) => row.id));
  const chosen = list.filter((row) => !bandwriting && !outdated && selected.has(row.id) && !locked.has(row.id));
  const onSelect = /* @__PURE__ */ __name((id, on) => setSelected((before) => {
    const next = new Set(before);
    if (on && !locked.has(id)) {
      next.add(id);
    } else {
      next.delete(id);
    }
    return next;
  }), "onSelect");
  const onSelectPage = /* @__PURE__ */ __name((on) => setSelected(
    () => on ? new Set(list.filter((row) => !locked.has(row.id)).map((row) => row.id)) : /* @__PURE__ */ new Set()
  ), "onSelectPage");
  const boxLabel = /* @__PURE__ */ __name((row) => fill(labels.selectrow, row.drawertitle), "boxLabel");
  const selection = decides ? {
    selected,
    locked,
    label: boxLabel,
    pagelabel: labels.selectpage,
    onSelect,
    onSelectPage
  } : void 0;
  const onExport = /* @__PURE__ */ __name(() => {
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
      pairs: chosen.map((row) => ({ userid: row.userid, competencyid: row.competencyid }))
    });
  }, "onExport");
  const identity = allcolumns.filter((column) => column.key.startsWith("identity:"));
  const shown = allcolumns.filter((column) => column.key === "worker" || column.key === "competency" || !column.fixed && column.active);
  const cards = view === "cards" || view === "auto" && narrow;
  let body = null;
  if (rows !== null) {
    body = cards ? /* @__PURE__ */ jsxDEV(
      Cards,
      {
        labels,
        columns: shown,
        identity,
        rows: list,
        single: narrow,
        selection,
        onInspect
      },
      void 0,
      false,
      {
        fileName: "public/local/evidencehub/js/esm/src/hub/HubView.tsx",
        lineNumber: 1002,
        columnNumber: 13
      }
    ) : /* @__PURE__ */ jsxDEV(
      Grid,
      {
        labels,
        columns: shown,
        identity,
        rows: list,
        widths,
        sort: current.sort,
        direction: current.direction,
        selection,
        onInspect,
        onSort,
        onWidth,
        onWidthCommit: () => flushref.current()
      },
      void 0,
      false,
      {
        fileName: "public/local/evidencehub/js/esm/src/hub/HubView.tsx",
        lineNumber: 1012,
        columnNumber: 13
      }
    );
  }
  const skeleton = SKELETON_COLUMNS.map((key) => ({
    key,
    title: key === "worker" ? labels.worker : "",
    sortable: false,
    "default": true,
    active: true,
    fixed: key === "worker"
  }));
  const workers = new Set(chosen.map((row) => row.userid)).size;
  const facts = listFacts(rows, filters);
  return /* @__PURE__ */ jsxDEV("div", { className: "local-evidencehub-rview-root", ref: root, "data-region": "local-evidencehub-hubview", children: [
    /* @__PURE__ */ jsxDEV(
      Band,
      {
        labels,
        summary,
        loading: bandloading || bandwriting,
        error: banderror,
        canfilter: rows !== null,
        chosenstatus: facts.chosenstatus,
        onStatus: (status) => setChoice(STATUS_FILTER, String(status)),
        onCompetency: (competencyid) => setChoice(COMPETENCY_FILTER, String(competencyid)),
        onRetry: () => retry({ ...NOTHING, band: true })
      },
      void 0,
      false,
      {
        fileName: "public/local/evidencehub/js/esm/src/hub/HubView.tsx",
        lineNumber: 1042,
        columnNumber: 13
      }
    ),
    /* @__PURE__ */ jsxDEV(
      Bar,
      {
        labels,
        assets: props.assets,
        narrow,
        scope: current.scope,
        summary,
        total: rows === null ? null : rows.total,
        filters,
        columns: allcolumns.filter((column) => !column.key.startsWith("identity:")),
        presets: rows?.presets ?? [],
        usedefault,
        haswidths: Object.keys(widths).length > 0,
        suspended,
        view,
        search: searchtext,
        searchmin: props.searchmin,
        searching: rowsloading,
        matrixurl: props.matrixurl,
        tableurl: props.tableurl,
        downloadurl: props.downloadurl,
        formats: props.formats,
        appliedsearch: current.search,
        sort: current.sort,
        direction: current.direction,
        downloadable: facts.downloadable,
        downloadheld: bandwriting || misfit,
        onScope: (scope) => run({ scope, page: 0 }, true),
        onSearch,
        onFilter: (filter, value) => storeFilters(withChoice(wanted.current ?? filters, filter, value)),
        onRemoveFilter: (filter) => storeFilters(without(wanted.current ?? filters, filter)),
        onClearFilters: () => writeFilters(without(filters), () => resetFilters(reportid)),
        onClearAll: () => {
          typed("");
          searchhold.current?.();
          searchhold.current = null;
          const searched = query.current.search !== "";
          query.current = { ...query.current, search: "" };
          if (wanted.current !== null || filters.some((filter) => filter.applied)) {
            writeFilters(without(filters), () => resetFilters(reportid));
            if (searched) {
              owe(EVERYTHING);
            }
          } else {
            run({ page: 0 }, true);
          }
        },
        onAccounts: (on) => ask({ suspended: on }),
        onColumn,
        onPreset,
        onDefaultColumns: () => {
          setWidths({});
          ask({ columns: {
            usedefault: true,
            keys: allcolumns.filter((column) => !column.fixed && column.default).map((column) => column.key)
          } });
        },
        onResetWidths: () => {
          setWidths({});
          storeWidths();
        },
        onView: setView
      },
      void 0,
      false,
      {
        fileName: "public/local/evidencehub/js/esm/src/hub/HubView.tsx",
        lineNumber: 1053,
        columnNumber: 13
      }
    ),
    /* @__PURE__ */ jsxDEV(
      RowsRegion,
      {
        labels,
        loading: rowsloading || writing,
        ...regionFacts(labels, rows, unread, unsaved),
        error: rowserror,
        filtered: isNarrowed(filters, current),
        cards,
        narrow,
        skeleton: { columns: skeleton, lead: "worker", widths, sizing: SIZING },
        dock: rows !== null && decides && chosen.length > 0 ? /* @__PURE__ */ jsxDEV(Dock, { labels, count: chosen.length, workers, posting, onExport }, void 0, false, {
          fileName: "public/local/evidencehub/js/esm/src/hub/HubView.tsx",
          lineNumber: 1127,
          columnNumber: 21
        }) : null,
        onRetry: () => retry({ rows: true, facets: true, band: false }),
        children: body
      },
      void 0,
      false,
      {
        fileName: "public/local/evidencehub/js/esm/src/hub/HubView.tsx",
        lineNumber: 1117,
        columnNumber: 13
      }
    ),
    rows !== null && rows.total > 0 ? /* @__PURE__ */ jsxDEV(
      Pager,
      {
        labels,
        page: current.page,
        perpage: current.perpage,
        perpages: props.perpages,
        total: rows.total,
        shown: rows.rows.length,
        narrow,
        onPage: (page) => run({ page }, false),
        onPerpage: (perpage) => run({ perpage, page: 0 }, false)
      },
      void 0,
      false,
      {
        fileName: "public/local/evidencehub/js/esm/src/hub/HubView.tsx",
        lineNumber: 1134,
        columnNumber: 17
      }
    ) : null
  ] }, void 0, true, {
    fileName: "public/local/evidencehub/js/esm/src/hub/HubView.tsx",
    lineNumber: 1041,
    columnNumber: 9
  });
}, "HubView");
var HubView_default = HubView;
export {
  HubView_default as default
};
//# sourceMappingURL=HubView.dev.js.map
