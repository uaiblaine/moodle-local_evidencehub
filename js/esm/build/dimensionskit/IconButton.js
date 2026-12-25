import{Counter as v}from"./Counter";import{Icon as a}from"./Icon";import{jsx as n,jsxs as y}from"react/jsx-runtime";/**
 * A control with an icon and no visible word: its accessible name, and the tooltip that repeats it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/IconButton
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const H=({assets:o,icon:r,label:t,tip:s,chevron:l=!1,badge:i,pressed:d,popup:p,expanded:c,controls:u,held:e=!1,onClick:m,onKeyDown:b,ref:f})=>y("button",{type:"button",className:"local-evidencehub-kit-iconbtn","aria-label":t,"data-local-evidencehub-kit-tip":s??t,"aria-pressed":d,"aria-haspopup":p,"aria-expanded":c,"aria-controls":u,"aria-disabled":e||void 0,ref:f,onClick:e?void 0:m,onKeyDown:e?void 0:b,children:[n(a,{assets:o,name:r}),l?n(a,{assets:o,name:"chevron",className:"local-evidencehub-kit-chevron"}):null,n(v,{value:i,loud:!0})]});export{H as IconButton};
