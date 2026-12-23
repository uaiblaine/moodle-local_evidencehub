import{Cards as w}from"../datareport/Cards";import{Html as p,Lines as b}from"../datareport/cells";import{IdentityLines as h,InspectButton as f,StatusLabel as R,cellHtml as l}from"./cells";import{Fragment as u,jsx as t,jsxs as a}from"react/jsx-runtime";/**
 * The hub's cards: the shared card view (datareport/Cards) with the hub's fixed lines (study, section 2.7).
 *
 * The worker with their identity lines and the Inspect action; the competency with the status label; "Valid
 * until"; the type of evidence. Every other chosen column follows in the card's list, behind "More" on a
 * narrow container, a field with nothing in it left out. A fixed line whose column the reader hid is left
 * out too: a card shows what the grid would.
 *
 * @module     local_evidencehub/hub/Cards
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const k=["worker","competency","status","expiry","type"],y=({row:o,column:i})=>a("div",{className:"local-evidencehub-rview-card-line",children:[t("span",{className:"local-evidencehub-rview-card-key",children:i.title}),t(p,{name:"local-evidencehub-rview-inline",html:l(o,i.key)})]}),P=(o,i,d,e,m)=>{const r=n=>i.find(C=>C.key===n),s=r("expiry"),c=r("type"),v=i.filter(n=>!k.includes(n.key)&&l(e,n.key).trim()!=="");return{head:a(u,{children:[a("div",{className:"local-evidencehub-rview-card-who",children:[t(p,{name:"local-evidencehub-rview-card-name",html:l(e,"worker")}),t(h,{row:e,identity:d})]}),t(f,{row:e,label:o.inspect,onInspect:m})]}),lines:a(u,{children:[a("div",{className:"local-evidencehub-rview-card-line",children:[t(p,{name:"local-evidencehub-rview-inline",html:l(e,"competency")}),r("status")?t(R,{row:e}):null]}),s?t(y,{row:e,column:s}):null,c?t(y,{row:e,column:c}):null]}),fields:v.map(n=>({key:n.key,title:n.title,content:t(b,{parts:[l(e,n.key)]})}))}},I=({labels:o,columns:i,identity:d,rows:e,single:m,selection:r,onInspect:s})=>t(w,{labels:o,rows:e,single:m,selection:r,renderCard:c=>P(o,i,d,c,s)});export{I as Cards};
