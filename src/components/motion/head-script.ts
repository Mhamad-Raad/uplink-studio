/**
 * Runs in <head> before first paint (plain inline script; the CSP hashes it).
 * - data-motion="paused" if the visitor paused motion before.
 * - data-intro="off" on repeat visits, small or touch screens, reduced motion, Save-Data,
 *   or when motion is paused. The intro is also skippable by any key or click,
 *   and CSS removes it after 1.3 s even if this script never runs.
 */
export const motionHeadScript = `(function(){var d=document.documentElement,off=function(){d.setAttribute("data-intro","off")};try{if(localStorage.getItem("uplink-motion")==="paused"){d.setAttribute("data-motion","paused");off()}if(localStorage.getItem("uplink-seen"))off();localStorage.setItem("uplink-seen","1")}catch(e){off()}var n=navigator.connection;if(!matchMedia("(min-width: 67.5rem) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches||(n&&n.saveData))off();if(d.getAttribute("data-intro")!=="off"){addEventListener("keydown",off,{once:true});addEventListener("pointerdown",off,{once:true});setTimeout(off,1500)}})()`;
