import{memo as a}from"react";import{plain as l}from"./str";import{Fragment as c,jsx as i}from"react/jsx-runtime";/**
 * A cell drawn from the server's formatted HTML, one fact per line.
 *
 * A data report's cells are formatted on the server, where the masking and the escaping ran, so a cell
 * is inserted as HTML and never built here. A cell that holds several facts has them joined by a
 * newline; the first line is the cell's line and the others its sub-lines. Every line ends in an
 * ellipsis, its whole text in its title.
 *
 * @module     local_evidencehub/datareport/cells
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const f=(t,n)=>n?t.split(`
`).map(e=>e.trim()).filter(e=>e!==""):[t],s=({html:t,name:n,title:e,decorative:r=!1,block:o=!1})=>i(o?"div":"span",{className:n,title:e,"aria-hidden":r||void 0,dangerouslySetInnerHTML:{__html:t}}),m=a(s),b=({parts:t})=>i(c,{children:t.map((n,e)=>i(m,{name:e===0?"local-evidencehub-rview-c":"local-evidencehub-rview-sub",title:l(n),html:n},e))});export{m as Html,b as Lines,f as splitLines};
