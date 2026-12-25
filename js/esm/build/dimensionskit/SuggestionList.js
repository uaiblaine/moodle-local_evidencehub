import{useEffect as h,useRef as k}from"react";import{num as y}from"./str";import{markParts as N}from"./suggest";import{Fragment as b,jsx as o,jsxs as l}from"react/jsx-runtime";/**
 * The list under the open search: filters to put in force, then items to go to.
 *
 * The focus stays in the field, whose aria-activedescendant names the active option: a press here never takes it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/SuggestionList
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const $=({id:r,suggestion:s,typed:g,active:t,onChoose:c})=>{const{label:n,group:a,count:u}=s,[p,e,m]=N(n,g),i=k(null);return h(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),l("div",{className:"local-evidencehub-kit-suggest-option",id:r,role:"option","aria-selected":t,ref:i,onClick:c,children:[l("span",{className:"local-evidencehub-kit-suggest-label",title:n,children:[p,e===""?null:o("mark",{className:"local-evidencehub-kit-suggest-mark",children:e}),m]}),a?l(b,{children:[" ",o("span",{className:"local-evidencehub-kit-suggest-group",children:a})]}):null,u===void 0?null:l(b,{children:[" ",o("span",{className:"local-evidencehub-kit-suggest-count",children:y(u)})]})]})},P=({assets:r,id:s,label:g,offer:t,itemsLabel:c,typed:n,active:a,onChoose:u})=>{const p=[{name:"filters",head:n===""?r.strings.startfilter:r.strings.filters,from:0,list:t.filters},{name:"items",head:c,from:t.filters.length,list:t.items}].filter(({list:e})=>e.length>0);return o("div",{className:"local-evidencehub-kit-suggest",id:s,role:"listbox","aria-label":g,onMouseDown:e=>e.preventDefault(),children:p.map(({name:e,head:m,from:i,list:v})=>l("div",{role:"group","aria-labelledby":`${s}-${e}`,children:[o("div",{className:"local-evidencehub-kit-menu-head",id:`${s}-${e}`,role:"presentation",children:m}),v.map((f,d)=>o($,{id:`${s}-${i+d}`,suggestion:f,typed:n,active:i+d===a,onChoose:()=>u(i+d)},f.key))]},e))})};export{P as SuggestionList};
