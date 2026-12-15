/** True when motion is paused (html[data-motion="paused"]). The visible pause button was removed
    at the owner's request (2026-12-16); reduced motion still stops everything. */
export const isMotionPaused = () =>
  typeof document !== "undefined" && document.documentElement.dataset.motion === "paused";
