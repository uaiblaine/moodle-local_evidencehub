import{Counter as y}from"./Counter";import{Icon as a}from"./Icon";import{previews as E}from"./preview";import{jsx as o,jsxs as B}from"react/jsx-runtime";/**
 * A control with an icon and no visible word: its accessible name, and the tooltip that repeats it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/IconButton
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const w=({assets:t,icon:i,label:r,tip:s,chevron:l=!1,badge:c,pressed:d,popup:p,expanded:u,controls:m,held:e=!1,preview:n,onClick:b,onKeyDown:v,ref:f})=>B("button",{type:"button",className:"local-evidencehub-kit-iconbtn","aria-label":r,"data-local-evidencehub-kit-tip":s??r,"aria-pressed":d,"aria-haspopup":p,"aria-expanded":u,"aria-controls":m,"aria-disabled":e||void 0,ref:f,onClick:e?void 0:b,onKeyDown:e?void 0:v,...n?E(n.onPreview,n.criterion):{},children:[o(a,{assets:t,name:i}),l?o(a,{assets:t,name:"chevron",className:"local-evidencehub-kit-chevron"}):null,o(y,{value:c,loud:!0})]});export{w as IconButton};
