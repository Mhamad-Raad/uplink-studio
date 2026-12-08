"use client";

import { useSyncExternalStore } from "react";

const KEY = "uplink-motion";
const EVENT = "uplink:motion";

export const isMotionPaused = () =>
  typeof document !== "undefined" && document.documentElement.dataset.motion === "paused";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

/** Visible pause button: stops every moving part (WCAG 2.2.2). Hidden with reduced motion, where nothing moves. */
export function MotionPause({ label }: { label: string }) {
  const paused = useSyncExternalStore(subscribe, isMotionPaused, () => false);

  const toggle = () => {
    const next = !paused;
    if (next) document.documentElement.dataset.motion = "paused";
    else delete document.documentElement.dataset.motion;
    try {
      if (next) localStorage.setItem(KEY, "paused");
      else localStorage.removeItem(KEY);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      aria-label={label}
      title={label}
      className="motion-only fixed end-4 bottom-4 z-30 grid size-11 place-items-center rounded-full border border-line-strong bg-[rgba(23,21,31,0.85)] text-text-2 backdrop-blur-md hover:text-text"
    >
      {paused ? (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M3 1.5v11l9-5.5z" fill="currentColor" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" />
        </svg>
      )}
    </button>
  );
}

export const MOTION_EVENT = EVENT;
