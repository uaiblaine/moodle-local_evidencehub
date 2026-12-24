import{fill as t,fillCount as l,num as i}from"../datareport/str";import{jsx as n,jsxs as c}from"react/jsx-runtime";/**
 * The bulk dock under the hub's rows (the Design System's data-report.md, "Bulk dock", D133 to D135).
 *
 * The count of the rows selected on this page, then how many workers they name: a dossier is per worker,
 * so two pairs of one worker are one dossier (the plugin's addition to the mould's count). One action,
 * "Export dossiers", the page's only one, so a solid fill. It needs no more input, so it opens no dialog
 * (D135): it posts the form at once (export.ts). Drawn only while something is selected; the view keeps it
 * out otherwise.
 *
 * @module     local_evidencehub/hub/Dock
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const p=({labels:e,count:r,workers:a,posting:o,onExport:d})=>c("div",{className:"local-evidencehub-rview-dock",role:"region","aria-label":e.dock,"data-region":"local-evidencehub-dock",children:[c("span",{className:"local-evidencehub-rview-dockcount","aria-live":"polite",children:[t(e.selected,i(r)),c("span",{className:"local-evidencehub-rview-dockworkers",children:[" \xB7 ",l(e,"selectedworkers",a,i(a))]})]}),n("div",{className:"local-evidencehub-rview-dockactions",children:n("button",{type:"button",className:`btn btn-primary${o?" disabled":""}`,"aria-disabled":o||void 0,onClick:o?void 0:d,children:e.exportdossiers})})]});export{p as Dock};
