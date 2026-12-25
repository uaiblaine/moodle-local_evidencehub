var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The rows' icons, drawn in currentColor and always decorative, each beside a word.
 *
 * A component cannot render core's pix icons ({{#pix}} is Mustache), so the glyph is inline SVG here; the filter
 * bar's arrive rendered in its assets.
 *
 * @module     local_evidencehub/datareport/icons
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const PATHS = {
  lock: "M4.5 7.5h7v6h-7zM6 7.5V5.5a2 2 0 0 1 4 0v2"
};
const Icon = /* @__PURE__ */ __name(({ name, className }) => /* @__PURE__ */ jsxDEV(
  "svg",
  {
    className: "local-evidencehub-rview-icon" + (className ? " " + className : ""),
    viewBox: "0 0 16 16",
    width: "16",
    height: "16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false",
    children: /* @__PURE__ */ jsxDEV("path", { d: PATHS[name] ?? "" }, void 0, false, {
      fileName: "public/local/evidencehub/js/esm/src/datareport/icons.tsx",
      lineNumber: 53,
      columnNumber: 9
    })
  },
  void 0,
  false,
  {
    fileName: "public/local/evidencehub/js/esm/src/datareport/icons.tsx",
    lineNumber: 40,
    columnNumber: 5
  }
), "Icon");
export {
  Icon
};
//# sourceMappingURL=icons.dev.js.map
