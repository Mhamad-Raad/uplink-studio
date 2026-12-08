"use client";

import { useEffect, useRef, useState } from "react";
import { isMotionPaused } from "./MotionPause";

type Props = {
  tables: string[];
  statuses: { label: string; color: string }[];
  title: string;
};

const TICK = 2400;

/**
 * The hero's "live system" card (desktop only). Every tick a new order arrives on top and the
 * others move down a step: NEW → COOKING → READY. First render matches the static HTML.
 * Stops while paused, hidden, off screen, on small screens or with reduced motion.
 */
export function LiveOrders({ tables, statuses, title }: Props) {
  const [k, setK] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 67.5rem) and (prefers-reduced-motion: no-preference)");
    const id = setInterval(() => {
      const el = ref.current;
      if (!el || !desktop.matches || document.hidden || isMotionPaused() || el.closest("[data-offscreen]"))
        return;
      setK((v) => v + 1);
    }, TICK);
    return () => clearInterval(id);
  }, []);

  const n = tables.length;
  const rows = statuses.map((s, i) => ({ id: (((i - k) % n) + n) % n, s }));

  return (
    <div ref={ref} className="contents">
      <div className="flex justify-between text-text-3">
        <span>{title}</span>
        <span className="anim-pulse text-live">● {12 + k}</span>
      </div>
      {rows.map(({ id, s }, i) => (
        <div
          key={`${id}-${k - i}`}
          className={`flex justify-between gap-2 rounded-lg bg-surface-2 px-2.5 py-1.5 ${i === 0 && k > 0 ? "order-in" : ""}`}
        >
          <span>{tables[id]}</span>
          <span className={s.color}>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
