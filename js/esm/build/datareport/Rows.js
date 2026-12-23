import{useRef as g}from"react";import{CardsSkeleton as R}from"./Cards";import{GridSkeleton as p}from"./Grid";import{Fragment as s,jsx as n,jsxs as o}from"react/jsx-runtime";/**
 * The rows' region: what it holds while the rows load, fail, are none, or are there.
 *
 * The first load draws a skeleton of the grid or of the cards, with aria-busy and a status for
 * assistive technology; later loads keep the old rows, dimmed, under a 2 px progress line. A failed
 * read says so with a retry, above the old rows when there are some and in place of the empty state, which
 * would answer for criteria nobody read. No rows is the empty state, worded for a filtered view or an
 * empty one. The rows themselves (the view's grid or cards) are the children; a dock the view keeps under
 * them (a queue's decision bar) follows the region.
 *
 * The retry's press leaves the focus on the region: the error goes as the retry starts, its button with it.
 *
 * Strings read from the view's labels: caption, loading, loaderror (where the view names no problem), retry,
 * empty, nomatch, nomatchhelp, scrollhint.
 *
 * @module     local_evidencehub/datareport/Rows
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const h=({labels:e,loaded:t,error:l,problem:d,total:i,filtered:r,cards:a,narrow:m,skeleton:u,children:v,onRetry:b})=>{const c=o("p",{className:"local-evidencehub-rview-error",role:"alert",children:[d??e.loaderror," ",n("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:b,children:e.retry})]});return l&&(!t||i===0)?c:t?i===0?o("div",{className:"local-evidencehub-rview-empty",children:[n("p",{className:"local-evidencehub-rview-empty-title",children:r?e.nomatch:e.empty}),r?n("p",{className:"local-evidencehub-rview-empty-text",children:e.nomatchhelp}):null]}):o("div",{className:"local-evidencehub-rview-dim",children:[l?c:null,v,a?null:n("p",{className:"local-evidencehub-rview-hint",children:e.scrollhint})]}):o(s,{children:[a?n(R,{single:m}):n(p,{...u}),n("span",{className:"visually-hidden",role:"status",children:e.loading})]})},f=e=>{const t=g(null);return o(s,{children:[o("section",{ref:t,className:"local-evidencehub-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"local-evidencehub-rows",tabIndex:-1,children:[e.loading&&e.loaded?n("div",{className:"local-evidencehub-rview-progress"}):null,n(h,{...e,onRetry:()=>{t.current?.focus(),e.onRetry()}})]}),e.dock??null]})};export{f as RowsRegion};
