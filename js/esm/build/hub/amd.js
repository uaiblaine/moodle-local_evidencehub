import{requireAsync as n}from"@moodle/lms/core/amd";/**
 * The one door from the hub's ES modules to the plugin's AMD drawer.
 *
 * A component cannot import an AMD module: the import map Moodle serves resolves `@moodle/lms/`, react and
 * react-dom, and nothing of RequireJS. The inspection drawer is an AMD core/modal subclass
 * (amd/src/drawer.js), so it is reached through core's own loader (`@moodle/lms/core/amd`), here only, and
 * never copied: the list and the matrix open the same drawer. Every module the view may load is a key of
 * `Modules`, so any other name is a type error under the tsc gate.
 *
 * @module     local_evidencehub/hub/amd
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const t=async e=>(await n("core/first"),n(e)),u=async(e,r,i,a)=>{try{await(await t("local_evidencehub/drawer")).open(e,r,i,a)}catch(o){try{(await t("core/notification")).exception(o)}catch{window.console.error(o)}}};export{u as inspect,t as load};
