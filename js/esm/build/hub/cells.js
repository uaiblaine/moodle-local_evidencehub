import{Html as c,Lines as l}from"../datareport/cells";import{Icon as u}from"../datareport/icons";import{makeSizing as m}from"../datareport/sizing";import{plain as a}from"../datareport/str";import{Fragment as v,jsx as n,jsxs as k}from"react/jsx-runtime";/**
 * The hub's cells as the grid and the cards draw them, and the columns' widths.
 *
 * A cell is the report's own formatted HTML (format_row(): the masking and the escaping already ran on the
 * server, as on core's table), so it is inserted as HTML and never built here. Two cells are drawn around
 * it: the status, as a status label whose tone is read from the row's effective status code (study,
 * decision 15), and the worker, with the identity fields the reader's report shows under the name and the
 * Inspect action at the cell's end where the server says the reader may open the pair's drawer.
 *
 * @module     local_evidencehub/hub/cells
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const p={worker:260,competency:240,status:180,expiry:132,count:104,type:200,issuer:200,competencyidnumber:150,framework:200,issuedate:132,expirydate:132,verification:160,changed:160},d=180,I={worker:200,expiry:104,issuedate:104,expirydate:104,changed:104},b=80,y=800,L=m(p,d,I,b,y),i=-1,R=0,w=1,E=2,g=3,f=4,h=5,x=t=>{switch(t){case E:return"success";case g:return"info";case f:return"warning";case h:return"danger";case w:case R:case i:default:return"neutral"}},o=(t,e)=>t.cells.find(r=>r.key===e)?.html??"",M=({row:t})=>{const e=o(t,"status");return e===""?null:k("span",{className:`local-evidencehub-rview-status local-evidencehub-rview-status--${x(t.status)}`,title:a(e),children:[t.status===i?n(u,{name:"lock"}):null,n(c,{html:e})]})},N=({row:t,column:e})=>e==="status"?n(M,{row:t}):n(l,{parts:[o(t,e)]}),P=({row:t,label:e,onInspect:r})=>t.inspect?n("button",{type:"button",className:"btn btn-sm btn-outline-secondary local-evidencehub-rview-inspect","aria-label":t.inspectlabel,"data-userid":t.userid,"data-competencyid":t.competencyid,"data-title":t.drawertitle,onClick:s=>r(s.currentTarget),children:e}):null,U=({row:t,identity:e})=>n(v,{children:e.map(r=>{const s=o(t,r.key);return s===""?null:n(c,{name:"local-evidencehub-rview-sub",title:a(s),html:s},r.key)})});export{N as CellContent,U as IdentityLines,P as InspectButton,R as MISSING,i as RESTRICTED,L as SIZING,M as StatusLabel,o as cellHtml,x as tone};
