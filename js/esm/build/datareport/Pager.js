import{useId as P}from"react";import{fillObject as f,num as s}from"./str";import{jsx as o,jsxs as b}from"react/jsx-runtime";/**
 * The foot of the rows: which rows these are, the pages and the page size (AR-D14: 30, 50 or 100).
 *
 * The server pages (one data query and one count whatever the size); the client never holds more
 * than one page. Narrow, the pages read "Page 2 of 9" between Previous and Next.
 *
 * @module     local_evidencehub/datareport/Pager
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const E=(e,t)=>[...new Set([1,e-1,e,e+1,t])].filter(r=>r>=1&&r<=t).sort((r,m)=>r-m),M=({labels:e,page:t,perpage:r,perpages:m,total:i,shown:w,narrow:y,onPage:g,onPerpage:N})=>{const d=P(),l=Math.max(1,Math.ceil(i/r)),c=t+1,v=i>0?t*r+1:0,k=i>0?v+w-1:0,h=(a,n,u)=>o("button",{type:"button","aria-disabled":n||void 0,onClick:n?void 0:()=>g(u),children:a});let p=[];if(y)p=[o("span",{className:"local-evidencehub-rview-pager-gap",children:f(e.pageof,{page:s(c),pages:s(l)})},"of")];else{const a=E(c,l);a.forEach((n,u)=>{u>0&&n-a[u-1]>1&&p.push(o("span",{className:"local-evidencehub-rview-pager-gap","aria-hidden":"true",children:"\u2026"},`gap${n}`)),p.push(o("button",{type:"button","aria-current":n===c?"page":void 0,onClick:()=>g(n-1),children:s(n)},n))})}return b("div",{className:"local-evidencehub-rview-foot",children:[o("span",{className:"local-evidencehub-rview-num","data-region":"local-evidencehub-range",children:f(e.range,{from:s(v),to:s(k),total:s(i)})}),l>1?b("nav",{className:"local-evidencehub-rview-pager","aria-label":e.pages,children:[h(e.previous,c===1,t-1),p,h(e.next,c===l,t+1)]}):null,b("span",{className:"local-evidencehub-rview-perpage",children:[o("label",{htmlFor:d,children:e.perpage}),o("select",{id:d,className:"form-select form-select-sm",value:r,onChange:a=>N(Number(a.target.value)),children:m.map(a=>o("option",{value:a,children:s(a)},a))})]})]})};export{M as Pager};
