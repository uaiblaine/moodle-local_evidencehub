import{Grid as u}from"../datareport/Grid";import{Html as y}from"../datareport/cells";import{CellContent as b,IdentityLines as g,InspectButton as C,SIZING as R,cellHtml as f}from"./cells";import{jsx as o,jsxs as i}from"react/jsx-runtime";/**
 * The hub's grid: the shared bounded grid (datareport/Grid) with the hub's cells.
 *
 * The lead column is the worker: their name linked to their evidence page as the report formats it, the
 * identity fields the reader's report shows under it, and the Inspect action at the cell's end. The status
 * is a status label; every other cell is the report's formatted HTML. A reader who may export dossiers gets
 * the selection (the Design System's selection variant), which the view builds and passes.
 *
 * @module     local_evidencehub/hub/Grid
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const k=({labels:t,columns:r,identity:n,rows:l,widths:d,sort:s,direction:m,selection:c,onInspect:a,onSort:p,onWidth:w,onWidthCommit:v})=>o(u,{labels:t,columns:r,lead:"worker",rows:l,widths:d,sizing:R,sort:s,direction:m,selection:c,renderLead:e=>i("div",{className:"local-evidencehub-rview-who",children:[i("div",{className:"local-evidencehub-rview-who-text",children:[o(y,{name:"local-evidencehub-rview-c",html:f(e,"worker")}),o(g,{row:e,identity:n})]}),o(C,{row:e,label:t.inspect,onInspect:a})]}),renderCell:(e,h)=>o(b,{row:e,column:h.key}),onSort:p,onWidth:w,onWidthCommit:v});export{k as Grid};
