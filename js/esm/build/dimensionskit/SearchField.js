import{useEffect as F,useRef as T}from"react";import{Icon as p}from"./Icon";import{IconButton as w}from"./IconButton";import{SuggestionList as B}from"./SuggestionList";import{useSuggestions as D}from"./useSuggestions";import{Fragment as M,jsx as o,jsxs as d}from"react/jsx-runtime";/**
 * The search in place: a button that opens into a field, and the eraser that empties the field and keeps it open.
 *
 * Its owner decides when it folds, since that moves what is around it; Escape alone folds it at once from here, the
 * text staying in force, and gives the keyboard back to the button. Where the surface offers suggestions the field is
 * the combobox of the list under it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     local_evidencehub/dimensionskit/SearchField
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const A=({assets:n,id:r,search:e,open:a,narrow:m=!1,onOpen:f,onEscape:b,onClose:g,onLeave:v,onReturn:h,button:y,input:l})=>{const c=T(a),{offer:E,listed:u,active:i,typed:k,show:s,hide:C,choose:S,keys:x}=D(e,a,g);if(F(()=>{a&&!c.current&&l.current?.focus(),c.current=a},[a,l]),!a)return o(w,{assets:n,icon:"search",label:e.placeholder,onClick:f,ref:y});const L=e.suggestions?{role:"combobox ","aria-autocomplete":"list","aria-expanded":u,"aria-controls":r,"aria-activedescendant":i>=0?`${r}-${i}`:void 0}:{},R=d("span",{className:"local-evidencehub-kit-search-field",onFocus:h,onBlur:t=>{t.currentTarget.contains(t.relatedTarget)||(C(),v(t.relatedTarget))},children:[e.busy&&e.value.trim().length>=e.min?o("span",{className:"local-evidencehub-kit-spin","aria-hidden":"true"}):o(p,{assets:n,name:"search"}),o("input",{ref:l,type:"search",className:"local-evidencehub-kit-search-input","aria-label":e.placeholder,placeholder:m&&e.short?e.short:e.placeholder,autoComplete:"off",...L,value:e.value,onClick:s,onChange:t=>{s(),e.onChange(t.target.value)},onKeyDown:t=>{x(t),t.key==="Escape"&&(t.preventDefault(),b())}}),e.value!==""?o("button",{type:"button",className:"local-evidencehub-kit-eraser","aria-label":n.strings.cleartext,"data-local-evidencehub-kit-tip":n.strings.cleartext,onMouseDown:t=>t.preventDefault(),onClick:()=>{e.onChange(""),s(),l.current?.focus()},children:o(p,{assets:n,name:"eraser"})}):null]});return d(M,{children:[R,u?o(B,{assets:n,id:r,label:e.placeholder,offer:E,itemsLabel:e.suggestions?.itemsLabel,typed:k,active:i,onChoose:S}):null]})};export{A as SearchField};
