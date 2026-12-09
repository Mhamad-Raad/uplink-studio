/**
 * One inline script at the end of <body> (no React, no hydration cost):
 * - shows the floating WhatsApp button (html[data-wa]) once the hero is gone, except over #contact;
 * - pauses decorative loops ([data-loop]) while they are off screen;
 * - reveals [data-reveal] blocks as they scroll in. Content is visible without JavaScript:
 *   the hidden start state only applies once html[data-reveal-ready] is set here, and blocks
 *   already on screen are marked shown first. Skipped entirely with reduced motion.
 */
export const loopScript = `(function(){if(!("IntersectionObserver"in window))return;var d=document.documentElement;var hero=document.getElementById("top"),contact=document.getElementById("contact"),seen={hero:!!hero,contact:false},wa=function(){d.toggleAttribute("data-wa",!seen.hero&&!seen.contact)};wa();var wo=new IntersectionObserver(function(es){es.forEach(function(e){seen[e.target===hero?"hero":"contact"]=e.isIntersecting});wa()});hero&&wo.observe(hero);contact&&wo.observe(contact);var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.toggleAttribute("data-offscreen",!e.isIntersecting)})});document.querySelectorAll("[data-loop]").forEach(function(el){io.observe(el)});if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var els=document.querySelectorAll("[data-reveal]"),h=innerHeight;els.forEach(function(el){if(el.getBoundingClientRect().top<h)el.setAttribute("data-in","")});var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.setAttribute("data-in","");ro.unobserve(e.target)}})},{rootMargin:"0px 0px -10% 0px"});els.forEach(function(el){if(!el.hasAttribute("data-in"))ro.observe(el)});d.setAttribute("data-reveal-ready","")})()`;
