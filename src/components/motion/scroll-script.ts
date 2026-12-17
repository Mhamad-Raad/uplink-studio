/**
 * Glide with momentum for links to a section of the same page. CSS smooth scrolling has no speed
 * or curve setting, so this takes over when JavaScript runs; CSS stays as the fallback.
 * - Starts slow, speeds up for the first 70% of the time, then brakes softly into the section.
 * - 0.8–1.2 s depending on distance; the target is measured every frame, so a closing menu or a
 *   late image cannot throw it off.
 * - Any wheel, touch, key or press hands control straight back to the visitor.
 * - Setting the hash at the end keeps the address, Back button and keyboard focus native.
 * - Skipped with reduced motion, for new-tab clicks, and for the skip link (#main).
 */
export const scrollScript = `(function(){var id=0,stop=function(){cancelAnimationFrame(id);id=0};["wheel","touchstart","pointerdown","keydown"].forEach(function(t){addEventListener(t,stop,{passive:true})});document.addEventListener("click",function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest("a[href*='#']");if(!a||a.target==="_blank"||a.hash.length<2||a.hash==="#main"||a.origin!==location.origin||a.pathname!==location.pathname||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var el=document.getElementById(decodeURIComponent(a.hash.slice(1)));if(!el)return;e.preventDefault();stop();var from,t0,ms,pad=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0,to=function(){return Math.max(0,Math.min(el.getBoundingClientRect().top+scrollY-pad,document.documentElement.scrollHeight-innerHeight))},step=function(t){if(t0===undefined){t0=t;from=scrollY;ms=Math.min(1200,800+Math.abs(to()-from)/12)}var p=Math.min(1,(t-t0)/ms),k=p<.7?p*p*p/.5635:1-(1-p)*(1-p)/.23;scrollTo({top:from+(to()-from)*k,behavior:"instant"});if(p<1)id=requestAnimationFrame(step);else{id=0;if(location.hash!==a.hash)location.hash=a.hash}};id=requestAnimationFrame(step)})})()`;
