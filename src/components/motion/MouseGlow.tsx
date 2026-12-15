"use client";

import { useEffect, useRef } from "react";

/* Experiment: a soft glow follows the mouse and tints the page background.
   Over a box (.spot) the glow moves inside it: a light and a dot grid that follow the mouse.
   Its colour drifts from purple to blue to pink as the mouse moves across the screen.
   Mouse only (no touch), off with reduced motion, frozen by the pause button. */
const STOPS = [
  [167, 139, 250], // purple (the accent)
  [96, 165, 250], // blue
  [244, 114, 182], // pink
];

function colorAt(t: number) {
  const x = Math.min(Math.max(t, 0), 1) * (STOPS.length - 1);
  const i = Math.min(Math.floor(x), STOPS.length - 2);
  const f = x - i;
  return STOPS[i].map((c, k) => Math.round(c + (STOPS[i + 1][k] - c) * f)).join(" ");
}

export function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const root = document.documentElement;
    // The glow is anchored at the inline start (the right edge in Kurdish and Arabic); centre it on the mouse.
    const rtl = getComputedStyle(el).direction === "rtl";
    const half = el.offsetWidth / 2;
    let tx = innerWidth / 2,
      ty = innerHeight / 3,
      x = tx,
      y = ty,
      frame = 0;

    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${(rtl ? x - innerWidth + 2 * half : x) - half}px, ${y - half}px, 0)`;
      root.style.setProperty("--glow", colorAt(x / innerWidth));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || root.dataset.motion === "paused") return;
      tx = e.clientX;
      ty = e.clientY;
      // Inside a box: the light moves into the box (CSS hides the outer glow there).
      const box = (e.target as Element).closest?.(".spot") as HTMLElement | null;
      if (box) {
        const r = box.getBoundingClientRect();
        box.style.setProperty("--sx", `${tx - r.left}px`);
        box.style.setProperty("--sy", `${ty - r.top}px`);
      }
      el.dataset.on = "";
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => delete el.dataset.on;

    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="mouse-glow" />;
}
