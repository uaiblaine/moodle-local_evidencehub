import{useRef as u}from"react";import{useKeptFocus as h}from"./focus";import{Icon as b}from"./Icon";import{fill as d}from"./str";import{jsx as o,jsxs as s}from"react/jsx-runtime";/**
 * The filters in force, each removed with one press, then "Clear all" from two up.
 *
 * The row stays in the page while it is empty, hidden: a chip that goes leaves the keyboard on the chip that takes
 * its place, or where the row's owner says when none is left.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/Chips
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const C=({assets:l,chips:n,onClearAll:m,aside:i,fallback:p})=>{const a=u(null),c=h(),r=e=>{const t=a.current?.querySelectorAll(".local-evidencehub-kit-chip")??[];return t[Math.min(e,t.length-1)]??p?.()??null};return s("div",{className:"local-evidencehub-kit-chips","data-region":"local-evidencehub-kit-chips",hidden:n.length===0&&!i,ref:a,children:[n.map((e,t)=>s("button",{type:"button",className:"local-evidencehub-kit-chip","aria-label":d(l.strings.removefilter,e.text),onClick:()=>{c(()=>r(t)),e.onRemove()},children:[o("span",{className:"local-evidencehub-kit-chip-text",children:e.text}),o(b,{assets:l,name:"remove"})]},e.key)),n.length>1?o("button",{type:"button",className:"local-evidencehub-kit-clearall",onClick:()=>{c(()=>r(0)),m()},children:l.strings.clearall}):null,i]})};export{C as Chips};
