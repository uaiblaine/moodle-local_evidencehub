# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

### Fixed

- **The filter bar is the family's kit 2026100508** (2026100534). A menu, a panel or a download whose button goes away or is held
  while it is open is closed: it took the page's next Escape and came back open by itself. A filter whose values all list
  nothing says so, instead of an empty panel. On a phone a panel left open inside a dialogue opens in it and not behind
  it, and in a narrow column a menu keeps to the column. A menu's link leads to web addresses alone, and one that is off
  leads nowhere and says why. The search no longer stays open for good after a press the page never saw end.
  An open panel or menu ends inside the window, a press outside gives the keyboard back to the button it came from, and `/`
  pressed in a dialogue opens no search behind it.

### Changed

- Version 2026100532: the filter bar of the hub's list is the one the Dimensions family shares, kept here as a generated
  copy, so nothing else has to be installed. What a reader sees change: the search closes when the reader leaves it, with
  its text kept on a chip that reads "Search: ..." (it read "Name: ..."); a side of the scope that would list nothing is not
  offered unless it is the one chosen; the filters' panel is wider on a desktop; and the icons are the theme's. The 27
  strings only the old bar read (`reportviewfilters`, `reportviewclearall`, `hubdownload` and the like) are gone, their
  words now under `kit_`: a site that customised one does it again there.

### Fixed

- **The filter bar in a narrow column, and three smaller repairs** (2026100533), from the family's kit 2026100506. In a narrow column of a wide window (a block drawer,
  a side column) Filters opened a sheet across the whole window: the panel now hangs under the controls, as wide as the
  bar, and is a sheet on a narrow screen only. A bar whose controls do not fit beside a long scope takes its narrow form
  instead of wrapping. Escape puts a button's tooltip away until the reader comes to a button again. A filter with no value
  to offer no longer draws its heading, and the edges are thicker where the system asks for more contrast.
- Version 2026100531: the evidence page of another person opens for a reviewer who may not see that person's profile. On
  a site that displays developer messages, with messaging, blogs and notes out of the reviewer's reach, it stopped with
  "Undefined variable $addbefore", raised by the forum's entry in the person's navigation menu. With messaging off, that
  menu, and the person's name in the breadcrumb, now appear only to viewers with `moodle/user:viewdetails` over the
  person; with messaging on, as Moodle installs it, nothing changes in them.
- In the same version, the hub's menus are as wide as their widest item, so the hint of "Automatic" ("Cards on a narrow
  screen") is no longer drawn over the label.
- In the same version, no page runs past the side of a phone's screen: the shared dossiers, the validity policies and
  the verification page scroll their table inside its own box, and the matrix, which had a box, no longer widens the
  page with its hidden texts.
- In the same version, the matrix's columns are a little wider and keep a word such as "Occupational" whole in the
  heading; a longer one is hyphenated where the browser supports it.
- Version 2026100530: the inspection drawer names, beside "Verify or reject", the other competencies the decision counts
  for. An evidence linked to several was decided on there with no word of the others.
- In the same version, a data request of a verifier or a dossier issuer finds and exports, in the system context, what
  they did about a worker whose account was deleted. Their deletion still leaves the worker's rows.
- In the same version, two components of the hub's list are split to pass the lint; nothing on the page changes.
- Version 2026100529: a verified evidence no longer proves a competency it was linked to after the verification. Under a
  policy that requires verified evidence, such a link sends the decision back to pending, as an edit does, unless
  whoever linked it may decide on the evidence; the verifiers are asked again. A link to a competency that does not
  require verification, and an unlink, keep the decision. Links made before this version are not reviewed.
- In the same version, "Verify or reject" decides on what the verifier was shown: when the details, the evidence, its
  files or its linked competencies changed since the page or the drawer showed them, the decision is refused and the
  verifier is asked to reload. `details::verify()` and `details::reject()` take the digest of what was shown.
- In the same version, nobody verifies or rejects inside "Log in as", and an edit made there never keeps a decision.
- In the same version, a reset that finds the details locked by another writer is queued instead of lost (new ad hoc
  task `reset_decision`).
- In the same version, the readiness web service, a new dossier, the verification page's current status, the evidence
  page, the drawer and the pills no longer read a pair as compliant after its expiry while the task had not reached it.
  "Evaluate validity transitions" runs every five minutes instead of hourly and goes on until nothing is due (at most
  five minutes a run), instead of 500 pairs an hour; a site that customised its schedule keeps its own.
- In the same version, the verifiers are asked when a pending evidence is linked to a competency that requires
  verification after its details were entered, the order the evidence page leads to.
- In the same version, a failing rating given in a course that does not push its ratings to learning plans no longer
  renews the date of an older proficient rating. A pair already dated that way is corrected by the weekly reconcile.
- In the same version, deleting an account deletes the details of the worker's evidence; the upgrade deletes those
  whose evidence was already gone. The trail, the dossiers and the export requests stay, and a data request now reaches
  them after Moodle removed the user context, in the system context.
- In the same version, the readiness web service answers `ready` false for a template that requires no competency.
- In the same version, `local/evidencehub:receivealerts` declares the personal data risk: a role that may only override
  safe capabilities can no longer grant or override it.
- In the same version, a pair is recomputed once the save that changed it has committed, not inside it: two saves about
  one worker and competency at the same moment could store the older status, or roll one of the saves back.
- In the same version, a policy corrected or removed while the recomputation of the change before it runs queues its own:
  it used to be dropped for the pairs that run had done already, until the weekly reconcile. The same holds for a queued
  pair and for a verification request.
- In the same version, the form of a new competency override no longer clears "Only verified evidence counts" inherited
  from a technical framework policy.
- In the same version, a dossier export whose background process was killed is marked failed and its requester told when
  the task runs again, instead of staying "running" in silence; one killed after it was stored is announced then.
- In the same version, a form saved in the inspection drawer reads the hub's list again in place: the scope, the search,
  the sort, the page and the selection stay. The matrix still reloads its page.
- In the same version, a matrix page past the last one shows the last one, and a double click on its "Export dossiers"
  exports once.
- In the same version, each status has its own sign in the matrix's cells and legend, not only a colour: "compliant" and
  "awaiting verification" were both blank, "due soon" and "due, critical" both a number of days.
- In the same version, the actions repeated for each evidence or competency name it to assistive technology; Previous,
  Next and the list's "Export dossiers" keep the keyboard focus when they can do nothing more; a line of the hub's band
  gives its label in full in its tooltip.
- In the same version, "Revoke" on a dossier and "Remove override" on a policy ask for confirmation.
- In the same version, the weekly digest lists at most 50 workers, those with the most urgent pairs, and 20 pairs of each,
  and says how many more there are.
- In the same version, "Reconcile validity statuses" reads the site a range of 100 workers at a time instead of the whole
  set of pairs for every 500, and a run that was killed is resumed where it stopped.
- In the same version, `local_evidencehub_report_rows` asked for no counts returns only the option in force of each filter;
  the names of the cohorts are formatted only when they are returned.

- Version 2026100528: the first click after opening the search of the hub's list is no longer lost. With the search
  open and empty, a press on Filters, Columns, View or Download folded the field at once, so the button moved away
  before it was released and nothing opened. The field now folds as the click arrives, for a mouse and for a finger;
  leaving it with Tab still folds it at once. No database changes.
- In the same version, the hub's list keeps the newest choice: a second filter, column or accounts choice made before the
  first was stored could drop it, and a choice whose write failed was forgotten by "Retry". Each choice is now built
  on the one before it, the writes go one at a time, and a failed one is sent again before the next read. A column
  choice no longer loses the filters' counts asked for just before it.
- In the same version, a failed read over an empty list says so, with "Retry", instead of "nothing matches", and
  the failures of the list and of its figures are announced to screen readers.
- In the same version, on the hub's list: a second quick press on a heading reverses the sort; the filters' counts
  are not left old by a sort or a page pressed while they were on their way; while a filter or the accounts chosen are
  not saved, the error says so and the rows, which do not follow them, can be neither downloaded nor selected (the
  Download button keeps its place meanwhile); the file is in the order the heading shows; a second
  failure in a row is announced; and the focus stays in the list when a filter's chip or "Retry" goes away.
- In the same version, a link in a row is no longer replaced by an equal one whenever the list is drawn again, which lost
  a press made at that moment.
- In the same version, a dossier export that fails is in the site's log as the event `dossier_export_failed`, with the
  error's code, and the background task's log says which error it was and where; the requester's message is unchanged.

- Version 2026100527: names (competencies, frameworks, templates, evidence, evidence types, course categories, profile
  fields and the site) are plain text on a site that has switched off "Remove HTML tags from all activity names"
  (`formatstringstriptags`), where `format_string()` returns HTML even with escaping off: "R&D" was drawn as
  "R&amp;D", and a name with a tag failed the whole response of the readiness web service. They are formatted by the
  new `local\plaintext` helper, held by a test that scans the plugin. Nothing changes with the setting on. No
  database changes.

### Added

- Version 2026100524: `local_evidencehub/maxqueuedexports` (2, at least 1): a user may have at most that many
  dossier exports waiting or being prepared in the background; another is refused ("errordossierqueuefull") until
  one finishes, decided under the user's queue lock so two requests at once cannot both pass. Only exports created
  in the last 24 hours count, so a stream that died leaving its row running stops blocking the user after a day. A
  streamed export is not counted. The hub returns to the list or the matrix with the reason when the queue is full.

- Version 2026100520: the validity policy in `local_dimensions`' Competency hub. A listener of
  `\local_dimensions\hook\competency_panel_sections` (`local\policy_section`) adds a "Validity policy" section to
  the panel of the selected competency: the rows of the Validity policies page and who sets the policy (the
  competency, the framework or the default), to a holder of `view` or `managepolicies` in the framework's context;
  "Edit policy" to `policies.php` for `managepolicies` only. The competency's own framework is read and a
  hook naming another gives nothing. Three statements a panel; no dependency on `local_dimensions`, whose hook
  class is named in `db/hooks.php` only. Gates G550 to G556.
- The hub's pairs of a template as core's system report, `hub_pairs`: the hub's own rows, values, restriction
  and default order (restricted and missing first, then the earliest day), with filters by status ("missing"
  included), cohort, type of evidence and the worker's name. `index.php?view=table` renders it with a link back to
  the list, and the hub's tabs gain a "Table view" link to it; the hub's list, matrix, download and dossier export
  are unchanged. The pair set and its restricted rule are now written once (`local\pairset`), read by the hub's
  base set, the custom-report datasource and the new report.
  The report refuses a guest account and a report built with a `download` parameter, and its identity columns are
  the hub's own: the user table's fields the reader may see, never a custom profile field named in `showuseridentity`.
- Version 2026100515: the pairs report read headlessly, for the hub's coming React view. Three AJAX web services,
  each behind the hub's own door (the context and the template both checked, guests refused, `view` required):
  `local_evidencehub_report_rows` (a page of pairs in two statements on the pair's two-part key, the columns, the
  filters with their counts grouped in SQL, the presets, the reader's grid, and whether the reader may select rows
  for the dossier export, `candecide` and each row's `selectable`: the export's own rule, `exportdossier`), `local_evidencehub_report_summary`
  (workers, ready workers and the rate, pairs, pairs needing attention, pairs expiring in 30 days, the pairs per
  status, the five competencies with most open pairs, and the workers hidden by permissions; cached in the new
  application caches `reportsummary` and `reportgeneration`, unless searched) and `local_evidencehub_set_report_preference`. The report gains a column catalogue
  (the reader's choice, in the new user preference `local_evidencehub_report`, declared and exported by the
  privacy provider), the presets "validity" and "evidence", the filters competency, verification and "valid until"
  (expired, or within 30, 60 or 90 days), page sizes 30, 50 and 100, and three request parameters that can only
  narrow it: the scope (needing attention or all), a search by the worker's name, and whether suspended accounts
  are listed. The hub's page is unchanged.
- Version 2026100518: the hub's list of a template is the fleet's data report, drawn in React (Moodle 5.3; the
  bundle `js/esm/build/bundle.js` with its source manifest, built from `js/esm/src`). A band (workers, with those
  hidden by permissions; ready workers and the rate; pairs needing attention; pairs expiring in 30 days; the pairs
  by status and the competencies with most open pairs, each line setting its filter); a bar with the scope
  ("Needs attention" or "All", each with its count), the count, Filters (status, cohort, competency, type of
  evidence, verification and valid until, with their counts, stored in core's report filters, and "Accounts",
  active only or including suspended accounts, kept in the reader's preference), Columns (the catalogue, the sets
  "Validity" and "Deciding evidence", the default columns, the column widths), View (automatic, table or cards,
  then the matrix and core's table view) and a search by the worker's name; a grid with sortable and resizable
  columns or cards; a pager of 30, 50 or 100 pairs. A reader who may export dossiers selects pairs on the page
  and exports their workers' dossiers from a dock under the rows, through the hub's existing export; "Inspect"
  opens the existing drawer. Without JavaScript the page holds core's table. The hub opens on the reader's last
  template in that place while it is still offered. The matrix, the table view, the download and the dossier
  export's server side are unchanged; the old list's code stays until the next stage removes it.
- Version 2026100519: the list's bar gains Download, a menu of the site's enabled formats, each a link to the hub's
  own download (`index.php?download=<format>`, GET with the sesskey): the pairs report's own table under the
  criteria in force (the reader's stored filters, the scope, the search, the sort, the suspended choice, the chosen
  columns), a restricted pair masked as in the list, logged with `hub_downloaded` once, with the number of rows the
  file holds. Core's report download stays refused: the report is not downloadable, and refuses a `download`
  parameter. Offered once the rows have arrived and while there are any.
- The plugin's uninstall (`db/uninstall.php`) removes what core's leaves: the pairs report's persistents with every
  reader's stored filter values, and the plugin's user preferences.
- The privacy provider declares, finds, exports and deletes a reader's stored filter values of the pairs report
  (`reportbuilder_user_filter` rows of this plugin's reports, which core's provider leaves out for a system report),
  in the reader's own user context, with the template and the hub context named.
- Four fixes to the list's download and the matrix: a request that names core's dynamic table service
  (`info=core_table_get_dynamic_table_content`) no longer leaves the table without its report, which ended the
  download and the matrix in a fatal error; a statement's parameter arrays that share a name throw instead of one
  silently keeping the other's value; `index.php` logs the visitor in before it looks the context up, so a visitor not
  logged in cannot tell an existing context id from a missing one; and deleting an account removes the reader's stored
  filter values of the plugin's reports, which the privacy finder could no longer reach once the user context is gone.

### Changed

- Version 2026100526: the sentences the pages build from a value (the competency's "until" date, a dossier's
  revocation date and the hub's "opened from" category) are now built by the page's output class from the plain
  value and printed escaped once, not handed to the `{{#str}}` helper (D200, K41). No visible change; a new test
  scans every template for a string helper that takes a variable, and another renders each sentence (the hub's
  with a category name holding quotes, an ampersand and a bracket).
- Version 2026100525: the standalone link buttons no longer underline, at rest or hovered, in either colour mode:
  "Show more" and "Show less" on a report card, the evidence card's view action, "Remove override" in the policies
  table, and the report's "Clear all", which keeps its ink at rest and takes the brand ink on hover. The pointer
  changes their ink; the focus ring marks the keyboard.

- The matrix reads the list's criteria (decision 11): its rows are the workers of the pairs report's rows under the
  reader's stored filters, the scope (`scope`, "Needs attention" by default; the list's View link passes its own)
  and the suspended choice, each showing every competency of the template. Its own filter form, status chips, tiles
  and tabs are gone; the page has the list's template picker, a line saying which criteria are in force with a link
  back to the list, the legend, the matrix, its pager and its dossier export, which returns to it.
- The dossier export takes the selection only: the posted workers are kept when they belong to the template's pair
  set as the reader may view it, suspended accounts as the reader's preference lists them, and nothing else (no
  status, cohort or search). The limits and refusals are unchanged; after the export the hub returns to the list or
  the matrix the post came from.
- A pair with a status and no expiry (valid with no end) sorts as the least urgent by "valid until": after every
  dated pair ascending, first descending, in the list's sort and the hub's pair set (the matrix's urgency); a
  restricted or a missing pair still sorts as the most urgent. The "valid until" filter, its counts and "Expiring in
  30 days" still read no day for it.
- At the narrow step the scope's cells keep their words on one line; "Pairs by status" leaves out a status with no
  pair unless it is the status filter in force.
- Release zips and GitHub downloads now carry `lang/pt_br`, with every other language in the
  repository: many sites install straight from GitHub. The package for the Moodle plugins
  directory stays English-only and is built apart.

### Removed

- Version 2026100524: the capability `local/evidencehub:managetypes`, which nothing checked.

- The old list of the hub: its page (`output\hub_page`, `templates/hub_page.mustache`), its reads
  (`hub_query::page()`, `page_keys()`, `page_details()`, `rows()`), its download of ticked rows (`hub_download`; the
  posted pairs' parser moved to `dossier_export::parse_pairs()`), its figures (`hub_kpis::get()`, `compute()`,
  `pager_count()` and the application cache `hubkpis`), and its filter's request and preference parsing
  (`hub_filter` keeps the pair set's cuts: template, cohort, search, suspended). The user preference
  `local_evidencehub_hubfilter` is deleted by the upgrade (decision 1: no migration) and no longer declared.

- The pairs report's headless rows and summary read the pairs fewer times. Measured on the EHR6 seed (10,000 workers
  by 30 competencies, 294,000 pairs, PostgreSQL 18), a rows call with facets took 909/1183 ms at p50/p95 for a reader
  of every worker, in up to 17 statements that varied between calls: six facet statements each scanned the whole pair
  set (53 to 92 ms each), and the page's key statement joined every pair to its status row and counted them with a
  window spilled to disk (150 to 250 ms) on every page turn and sort.
  - The facets whose own filter is not in force (status, competency, type, verification, valid until) are counted
    in one statement grouped by their masked fields and added up in PHP; the valid-until windows are grouped by the
    narrowest window a pair falls in and summed up. A facet whose filter is in force, and the cohort, keep their own.
  - The rows' total (the shared facet read's sum, or a count of its own with no column and no window), the hidden
    workers and the facet counts are kept in the `reportsummary` cache under the reader's scope and every criterion
    that cuts the rows (stored filters, status included, the scope, suspended accounts, today, the cohorts offered),
    retired by the report generation; neither a search nor a stored name filter with a value is kept (each value typed
    would add an entry). A page turn or a sort sends the page's two statements.
  - The summary reads its distribution, expiring pairs and open pairs per competency in one grouped statement.
  - The report joins the competency and its framework as LEFT joins on their primary keys, which list the same pairs
    (core refuses to delete a competency or framework a template uses) and let each database drop them from
    statements that read neither; for a reader who holds viewsensitive over every user, the report no longer reads
    the status table a second time for the restricted rule, which is false for every pair.
  - The summary's cache key also holds the cohorts offered, so hiding a stored cohort retires its figures.
  - A generation replaced inside a transaction (an observer, or a recomputation nested in a caller's) is replaced
    once more when the request ends, so a reader arriving before the commit cannot leave pre-commit figures under
    the new generation.
  - A page that comes back empty and counts again now answers the fresh facet counts, not the cached ones. A pair
    whose competency or framework row is missing in a damaged database keeps its row, with no name, instead of
    aborting the page.
  - The statement counts that varied between calls of one case came from core, not the report: `require_login()`
    updates the user's last access once a minute, and a long-lived process reloads `$USER`'s preferences every two
    minutes. The report's own statements are constant.
  - Statements per call for a manager, measured in the PHPUnit suite on PostgreSQL and MariaDB alike: the first page
    with facets 19 to 16 (of which three read the pairs, from eight), the same call again 19 to 13 (one reads the
    pairs, from eight), a page turn or a sort 13 (one reads the pairs, with no window), a search with facets 19 to
    15, the summary 17 to 15 (two read the pairs, from four), the cached summary 8.
- The plugin's maturity is BETA (was ALPHA).
- Version 2026100512: the code comments were audited against Moodle's guidance and the code they describe: 30
  that contradicted their code are corrected, and planning and environment references are gone, from the
  comments and from this changelog. No code changed; `amd/build/drawer.min.js.map` is rebuilt for its source's
  JSDoc.

- Version 2026100511: a new capability, `local/evidencehub:verifydossier` (system; guest and authenticated user
  by default), decides who may open a dossier's public verification page, as `tool/certificate:verify` does for
  certificates. A visitor who is not logged in is checked as the guest role and, refused, is asked to log in; a
  logged-in user without it is refused. The default keeps the page open to anyone holding the code.
- Version 2026100511: the verification page of a revoked dossier states the revocation and its date only: the
  snapshot (masked name, template, verdict, competencies, code, PDF fingerprint) and, under `verifylive`, today's
  statuses are no longer shown.
- Version 2026100510: the site setting `local_evidencehub/readinessbasis` chooses which readiness verdict
  readers get from the dossier PDF, the public verification page and the web service. `real` (default, the
  previous behaviour) states the worker's real readiness; `shown` states the readiness over what the reader is
  shown, so a competency restricted to that reader counts as not met. A dossier's snapshot now keeps both
  verdicts (`readiness` and `readinessshown`); under `shown` a snapshot issued before this version has no
  `readinessshown` and its page states no verdict.
- Version 2026100510: the plugin's three admin entries (Validity policies, Evidence hub, Readiness dossiers)
  are added to the `local_dimensions` category when it is already in the admin tree, and to `competencies`
  otherwise (`local\admin_tree::parent_category()`). Plugins load their settings in order of their localised
  names, so the category is found where "Competency Dimensions" sorts before "Evidence hub".

### Fixed

- Version 2026100524, external audit of 2026-11-25 (part B):
  - A prepared dossier ZIP records what it holds (`local_evidencehub_export.hassensitive` and `hassensitivefiles`,
    set by the builder before the first byte, for the streamed and the background export alike; rows from before
    are marked as holding both). Its download now also needs `local/evidencehub:viewsensitive` over every worker
    (the worker's own dossier excepted) when it holds unmasked sensitive rows, `includesensitivefiles` still on
    when it holds sensitive files, and competencies enabled (F-05).
  - Keeping a decision while editing a verified or rejected evidence follows the verification rule itself
    (`details::may_decide()`, also used by `verify()` and `reject()`): a verifier who may not read the evidence,
    or its sensitive type, sends it back to pending, through this plugin's form and tool_lp alike; a change of
    type is judged on the type saved. `details::can_verify()`, which pages use to offer the action, is the same
    rule for the current user (F-06).
  - A dossier prints the identifier only where the requester may see it: the ID number to whom core shows it
    among the identity fields, a profile field by its visibility for that worker; otherwise "u" and the user
    id, in the PDF, the file names and `manifest.csv` (F-07).
  - A dossier row is restricted by its evidence type's sensitive flag as well as the status row's own (F-08).
  - `local_evidencehub_get_readiness` treats a suspended worker as not found, and refuses a call while
    competencies are disabled; so does the verification form (F-09, F-11).
  - `local_evidencehub_report_rows` is declared a write service: it stores the reader's last template (F-11).
- Version 2026100523: the external security audit of 2026-11-25, part A.
  - A pair decided by evidence of a sensitive type logs a neutral entry into core's competency history ("Evidence
    hub: the validity of this competency changed.", the new string `evidence_status_restricted`), with no status and
    no date: core shows that history to readers without `viewsensitive`. The upgrade rewrites the plugin's earlier
    status entries of every pair flagged sensitive the same way. An expiry under a review policy still asks for the
    review.
  - The Privacy API's export of a requester's data carries their export requests without the prepared ZIPs, which
    hold other workers' dossiers; the ZIPs are still deleted with the requester's data. Deleting a worker's data
    now also deletes the ZIPs other requesters prepared with a dossier about that worker and marks those exports
    expired, before the dossier rows the download checks are gone.
  - The worker's evidence page gives a restricted card its type only: no verification state, verifier or time.
  - The drawer's timeline puts restricted items after the readable ones, by id alone, so their place bounds no
    issue day, and works out no gap while it holds a restricted item.
  - The verification page's live status also masks a pair whose deciding evidence's type is sensitive when its
    stored flag is not, shows no status today for a suspended or deleted worker, is never cached and sends no
    referrer (a `referrer` meta tag). A verification code with a trailing newline is malformed.
  - A pair that turns sensitive while its status stays the same has its earlier status entries in core's competency
    history rewritten into the neutral one (`status_repository::neutralise_history()`).
  - The drawer's audit rows of a restricted item keep their date and read "Details changed" (the new string
    `audit_restricted`) instead of the action, which would give back the verification state the card hides.
  Gates G600 to G629; G233, G234 and G318 retired (their behaviour changed), G216 follows the moved flag.

- Version 2026100522: the plugin's report persistents are told by the report's source, not by the component. Core's
  report services build a system report from the source and the component the client sends and create its
  persistent before asking the report's `can_view()`, so a reader of the hub could have the pairs report built under
  another component, and the stored filters they then saved there were outside the Privacy API's finder, export and
  deletes, the account deletion and the uninstall; and another plugin's system report built under this plugin's
  component was taken for this plugin's. One definition (`local\reportpersistents::is_plugins()`: a system report
  whose source is the pairs report, without case or leading separator) now serves the provider, the `user_deleted`
  observer and `db/uninstall.php`. The export of those stored filters also names an entry's hub context and template
  only where the subject may open the hub and read the template: a persistent's context and item are whatever a
  client named, and the export used to print another user's full name or any template's name for one. Gates G557 to
  G566.
- Version 2026100521: a filter change in the hub's list answers at the press. The list wrote the new filter to
  core's store and dimmed the rows only when that call had answered, so a reader waited 55 to 148 ms (measured on
  the 300,000-pair seed, more on a slow machine) with nothing moving; the rows and the band now dim when the
  filter is pressed and stay dimmed through the write and the read that follows it.
- Version 2026100517: a visitor whom an authentication plugin logs in on the way to the login page (single
  sign-on through its `pre_loginpage_hook`) reads the dossier when the account may verify; the page used to
  refuse it without reading the right again. The page's whole decision is now `dossier::require_verify()`.
- Version 2026100516: the public verification page sends the guest user, logged in as guest, to the login
  page when the guest role may not verify, as it does a visitor; and with `autologinguests` on, a visitor the
  guest role may not verify is no longer logged in as guest and then refused. Either way the login brings them
  back to the dossier they opened: the return carries its code, which the page's own URL leaves out.
- Version 2026100516: a framework's own policy on its policy page shows minimum hours, grace days and cycle
  months, as each competency's row does.
- Version 2026100516: removing a competency's policy override from the framework's policy page takes a POST;
  a GET with the session key is refused.
- Version 2026100516: the privacy metadata declares every column of the plugin's tables, including the links
  between them (`status.metaid`, `audit.metaid`, `dossier.exportid`, `export.contextid`) and the times
  (`status.nexttransition`, `status.timemodified`, `export.timecompleted`), and links to `core_message` for the
  alerts, digests and export notices the plugin sends.
- Version 2026100516: the evidence prompt on core's evidence pages no longer passes its unused count to the
  browser.
- Version 2026100514: a recomputation retired the hub's cached KPIs whenever it rewrote a status row, even when
  the row's status and sensitivity stayed the same, so the weekly reconcile emptied every cached count once per
  pair. They are now retired only when a row appears, goes, or changes its status or its sensitive flag.
- Version 2026100513: the dossier identifier setting (`local_evidencehub/identifierfield`) offered a class name and a
  method name instead of the ID number and the text profile fields, and its default was never stored, so every
  upgrade listed it as a new setting. Its choices are now a closure: core's select setting takes an array callable
  for the choices themselves. Dossiers kept printing the ID number throughout.
- The hub and the validity policies list named themselves twice in the breadcrumb: core already adds the active
  admin entry or category More menu node, so the page adds its own node only when none is active.
- The public verification page had no side gutter in the embedded layout: its content now sits in a centred
  container with padding (`.local-evidencehub-verify-page`).

### Added

- The family bridge (version 2026100509): a listener for `local_dimensions`' hook
  `competency_status_badges` (`db/hooks.php`; neither plugin requires the other, and core records a callback for
  an absent hook class without loading it). `local\validity_badges::for_user()` answers, for the current user,
  the "Validity: ..." pill of each asked competency of a worker: nothing for a guest, with competencies disabled
  or when the user cannot read the worker's evidence; "Restricted", without a date, for a pair decided by a
  sensitive evidence the viewer may not see; the status and, for compliant, due, critical and expired, its
  effective expiry; "Pending, no evidence" for a pair with no status row only under an explicit competency or
  framework policy. CI installs `local_dimensions` (`plugin-dependencies`).
- Alerts and the readiness web service (version 2026100508). Four message providers:
  `validitydue` and `validityexpired` tell the worker when a pair's status enters due or critical, or
  expired, from an external observer of `validity_status_changed` (so only after every open transaction
  commits, and only on a real change); `verificationrequested` asks the holders of `verify` assigned in the
  worker's user context (never the worker; for a sensitive type only those with `viewsensitive`) when an
  evidence's details enter pending under a policy requiring verification, through the ad hoc task
  `send_verification_request` (queued once per evidence, after the commit, so the form's reset and save
  make one request); `weeklydigest` sends each mentor (`receivealerts` and `userevidenceview` through
  roles in a worker's user context, e.g. `tool_cohortroles`) the pairs not compliant as the hub shows them
  to that mentor, with the compliant count. The scheduled task `send_weekly_digest` runs hourly; a round
  opens on Monday 07:00 site time, 200 mentors a run, resuming from `digestafter`, one digest per mentor
  per round. Every message is composed in the recipient's language and skips deleted, suspended and
  unconfirmed users. The web service `local_evidencehub_get_readiness` (template and exactly one of
  `userid` or `useridnumber`) returns the worker's real readiness and each competency's effective status
  and expiry for the caller, with a blocking flag; every worker refusal is one error. Pre-built service
  "Evidence hub readiness", disabled by default. Security read: a mentor's workers are confirmed with
  `has_capability()` for both capabilities and only templates the mentor reads are reported; the round's
  resume point is reset before the round is written; an immediate alert goes out only while the stored
  status (and, for due and critical, the expiry) is still the event's; one failing verification recipient
  no longer stops the others; an unknown template and an ID number the caller is not shown read like a
  template or worker out of reach.
- Readiness dossiers (version 2026100507). "Export dossiers" on the hub's list and matrix (for holders of
  `exportdossier` and `view`) posts the ticked workers with the filter; the selection is cut by the
  filter's visible rows and `maxexportworkers`. `local\dossier_builder` checks everything as the
  requester and writes, into any `archive_writer`, a folder per worker (a TCPDF page with a QR code to the
  verification page, and the deciding evidence's files, read in one statement over `{files}`) and
  `manifest.csv` with every file's SHA-256 and the workers left out; sensitive files only with
  `includesensitivefiles` and `viewsensitive`; the identifier is the ID number or a text profile
  field. Up to `syncmaxworkers` workers and `syncmaxbytes` the ZIP streams; above, the ad hoc task
  `build_dossier_export` runs as the requester, stores the ZIP in their user context for
  `exportretentiondays` days and sends the `dossierready` notification; `cleanup_dossier_exports`
  (daily) deletes expired ZIPs. Each dossier stores a row with its code, PDF hash and a snapshot
  without identifier or full name; the public `verify.php` shows that snapshot, the revocation and,
  with `verifylive`, today's status. The worker's evidence page lists the shared dossiers, which
  their creator or a site exporter can revoke (POST only, one conditional update). The snapshot always
  masks a competency decided by sensitive evidence; the export row records its hub context
  (`contextid`, upgrade step 2026100507), where a download re-checks the rights, with every worker's
  read access; manifest cells never start a formula; the task marks the export done inside its
  transaction and the cleanup also expires exports left behind. Events `dossier_exported` and `dossier_revoked`; the
  privacy provider exports and deletes the `export` file area. Seven settings on a new admin page.
- The readiness matrix (version 2026100506). The hub has a list and a matrix tab (`view=list|matrix`, part of the
  validated filter and its stored preference). The matrix shows one row per worker and one column per
  competency of the template, in the template's order, each heading with its policy kind's tag (REG,
  TEC, BEH), a legend of the statuses, and a cell per pair: the effective status's colour, the days left
  or since, a dash when missing and a lock when restricted, opening the pair's inspection drawer. It
  reads the list's base set in two statements (`local\hub_matrix`: a page of workers grouped, filtered
  by status with a `HAVING`, sorted by name or urgency; then every pair of those workers with their
  names), so the matrix and the list never disagree on a pair. The pager counts the KPIs' workers when
  no status chip narrows the rows, and runs one count statement otherwise. The table has a fixed layout
  and a sticky worker column, and is rendered in full by the server; a Behat step measures the page's
  layout shift on 200 workers by 25 competencies, seeded by a bulk generator entity (`matrix seeds`).
  Each row's checkbox posts the worker's id as `workers[]` (one dossier per worker).
- The inspection drawer (version 2026100505). Each row of the hub's grid opens a side sheet (a `core/modal`
  with its own template) for one worker and competency, its body a fragment
  (`local_evidencehub_output_fragment_pair()`) that checks the context, `local/evidencehub:view`,
  the right to read the worker's evidence and the competency (core's `read_competency()`), and the
  template itself; the learning plan link needs a template requiring the competency and a plan the
  viewer may read. It shows the
  effective status with the days left, core's proficiency to who may read it, the evidence in force
  with its files, the resolved policy in one sentence, every linked evidence as a timeline (newest
  issue first, its state, and the gap to the next record), the audit trail and the next change, each
  item following the sensitive rule on its own; and offers verify or reject, edit details, open in
  learning plan and register recycling. The evidence form takes a `competencyid` (and a
  `recyclefrom` whose type and issuer it copies when that evidence is the worker's, linked to the
  competency and readable) and links a new evidence to the competency through core on save.
- The hub page (`/local/evidencehub/index.php`), opened from Site administration >
  Competencies > Evidence hub or from a course category's More menu, locked there to that
  category's learning plan templates. For one template it lists every (worker, competency) pair of
  the workers with an active plan from it: KPI tiles per status with the readiness rate and how many
  workers the viewer's permissions hide, status chips (default "needs attention"), cohort, search,
  suspended and page size filters in a GET form, and a two-step grid (the page's keys, then their
  details) with its own pager, checkboxes and a download of every row or the ticked ones through
  core's dataformats (`hub_downloaded` event). Rows need core's `moodle/competency:userevidenceview`
  in the worker's user context, cut in SQL; a pair decided by a sensitive evidence the viewer may not
  see reads "Restricted" in the grid, the filters, the sort, the counts and the download. The KPIs
  are cached in an application cache retired by a generation that status writes and plan, cohort
  and user events replace. The last filter is kept as a user preference (exported by the privacy
  provider). A report builder datasource "Competency validity" serves site-level compliance staff.
  The status row stores whether its deciding evidence's type is sensitive (`issensitive`, filled by
  the first upgrade step, 2026100504), so the hub reads it without joining meta and type per pair.
- The validity engine. A pure validity calculator works out each (worker, competency) status
  (compliant, due, critical, expired, pending) from the linked evidence, the latest proficient
  rating and the competency's policy, with calendar days in the site's timezone; the status
  repository stores it under a per-user lock and, on a change, fires `validity_status_changed` and
  writes a log entry into core's competency history (a review request on expiry when the policy
  says so; never a rating change). Observers recompute on links, unlinks, ratings and details
  changes and clean up on competency, framework and user deletion. Tasks: hourly
  `evaluate_validity` over the next transitions, weekly `reconcile_validity`, ad hoc
  `recompute_scope` after a policy change. Policies page (`/local/evidencehub/policies.php`, under
  Site administration > Competencies) to set a framework's policy and override it per competency,
  in the framework's context; `validity_policy_updated` event. The evidence page shows the status
  of each linked competency, or only "Restricted" when a sensitive evidence the viewer may not see
  decides it. A status change and its log entry commit together; a pair whose user is locked is
  queued, and a failing pair never stops a task run.
- Evidence details. A worker's evidence page (`/local/evidencehub/evidence.php`) lists
  core's evidence of prior learning with its validity details and verification state, and opens
  one modal form that creates or edits the core evidence and its details in one save, plus a modal
  to verify or reject them. tool_lp's evidence pages prompt whoever may manage the evidence to
  complete missing details. The details API refuses details that break their type's rules, never
  lets a worker verify or reject their own evidence, and sends verified or rejected details back to
  pending when they change, unless a verifier other than the owner changed them. Each change writes
  the audit trail; three events (`evidence_details_updated`, `evidence_verified`,
  `evidence_rejected`); core's evidence update and delete events are observed. Details of a
  sensitive type are neither shown, edited nor decided on by a viewer without
  `local/evidencehub:viewsensitive`, and the writers of one evidence's details serialise under a
  lock and write only their own columns.
- The data model (seven tables), five seeded evidence types, seven capabilities, English
  and Brazilian Portuguese strings, and a privacy provider covering every table with personal data.
- The export request keeps a count of its workers instead of the proposal's list of ids: the
  dossier rows of the export already say who it covered, and a list inside a text column could not
  be cleaned by a deletion request.
