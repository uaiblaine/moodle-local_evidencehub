import{jsx as o}from"react/jsx-runtime";/**
 * The rows' icons, drawn in currentColor and always decorative, each beside a word.
 *
 * A component cannot render core's pix icons ({{#pix}} is Mustache), so the glyph is inline SVG here; the filter
 * bar's arrive rendered in its assets.
 *
 * @module     local_evidencehub/datareport/icons
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const n={lock:"M4.5 7.5h7v6h-7zM6 7.5V5.5a2 2 0 0 1 4 0v2"},r=({name:t,className:e})=>o("svg",{className:"local-evidencehub-rview-icon"+(e?" "+e:""),viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:o("path",{d:n[t]??""})});export{r as Icon};
