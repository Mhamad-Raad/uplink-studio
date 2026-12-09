/**
 * Visit alert beacon (plain inline script; the CSP hashes it). Sends one tiny POST to /api/visit
 * per visitor per day, 2 s after load, so quick bounces and most bots are skipped.
 * Skipped for automated browsers (navigator.webdriver). Opening any page with ?me turns it off
 * for that browser for good (so the owner doesn't ping himself). No personal data is sent.
 */
export const visitScript = `(function(){try{var k="uplink-visit",s=localStorage,q=new URLSearchParams(location.search);if(q.has("me"))s.setItem(k,"off");var t=new Date().toISOString().slice(0,10),v=s.getItem(k);if(v==="off"||v===t||navigator.webdriver)return;setTimeout(function(){if(document.visibilityState!=="visible")return;s.setItem(k,t);var r="";try{r=document.referrer?new URL(document.referrer).hostname:""}catch(e){}if(r===location.hostname)r="";var c=matchMedia("(pointer: coarse)").matches,w=Math.min(screen.width,screen.height);navigator.sendBeacon("/api/visit",JSON.stringify({path:location.pathname,ref:r,source:(q.get("utm_source")||"").slice(0,60),device:c?(w>=600?"tablet":"phone"):"computer"}))},2000)}catch(e){}})()`;
