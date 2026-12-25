import{useCallback as p,useEffect as h,useLayoutEffect as b,useRef as v,useState as y}from"react";import{Counter as S}from"./Counter";import{radioKeys as k}from"./focus";import{jsx as u,jsxs as f}from"react/jsx-runtime";/**
 * A segmented control: one of two to four visible values, each with its count where the surface counts.
 *
 * A radio group with one tab stop. The chosen cell's ground is one thumb that slides to it; until the cells have a
 * size to measure, the chosen cell carries the ground itself.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/Segmented
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const g=o=>{const t=o?.querySelector('[aria-checked="true"]');if(!o||!t||t.offsetWidth===0)return null;const i=window.getComputedStyle(o).direction==="rtl"?t.offsetLeft+t.offsetWidth-o.clientWidth:t.offsetLeft;return{width:t.offsetWidth,height:t.offsetHeight,transform:`translate(${i}px, ${t.offsetTop}px)`}},L=({label:o,value:t,cells:i,onChange:c})=>{const r=v(null),[a,d]=y(null),n=i.filter(e=>e.count!==0||e.value===t),m=n.some(e=>e.value===t)?t:n[0]?.value,l=p(()=>{const e=g(r.current);d(s=>JSON.stringify(s)===JSON.stringify(e)?s:e)},[]);return b(l),h(()=>{if(!r.current||typeof ResizeObserver>"u")return;const e=new ResizeObserver(l);return e.observe(r.current),()=>e.disconnect()},[l]),f("div",{className:"local-evidencehub-kit-root local-evidencehub-kit-seg"+(a?" local-evidencehub-kit-seg--thumb":""),role:"radiogroup","aria-label":o,ref:r,onKeyDown:e=>k(e,s=>c(n[s].value)),children:[a?u("span",{className:"local-evidencehub-kit-seg-thumb","aria-hidden":"true",style:a}):null,n.map(e=>f("button",{type:"button",className:"local-evidencehub-kit-seg-cell",role:"radio","aria-checked":e.value===t,tabIndex:e.value===m?0:-1,onClick:()=>c(e.value),children:[u("span",{children:e.label})," ",u(S,{value:e.count})]},e.value))]})};export{L as Segmented};
