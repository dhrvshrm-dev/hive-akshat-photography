"use client";

/* ------------------------------------------------------------------ *
 *  SlowGate — TEMPORARY intentional jank / performance degradation.
 *
 *  The site stays fully functional, but feels slow and laggy: scrolling
 *  stutters, clicks respond late, animations hitch. It does this by
 *  briefly blocking the main thread on a repeating interval. Nothing
 *  actually breaks — it just feels bad. It touches nothing else.
 *
 *  TO REMOVE COMPLETELY (one step):
 *    In app/layout.js, delete the `import SlowGate ...` line and the
 *    `<SlowGate />` line. (Optionally delete this file.)
 *
 *  TO TUNE how bad it feels:
 *    - Bigger BLOCK_MS or smaller GAP_MS => more stutter / lag.
 * ------------------------------------------------------------------ */

import { useEffect } from "react";

const BLOCK_MS = 1080; // how long each freeze lasts (main-thread block)
const GAP_MS = 350; // time between freezes

export default function SlowGate() {
  useEffect(() => {
    // Periodically freeze the main thread. Because everything in the page
    // (scroll handling, click handlers, animations) runs on this thread,
    // each freeze makes the whole site hitch and feel sluggish — without
    // actually breaking any feature.
    const interval = setInterval(() => {
      const end = performance.now() + BLOCK_MS;
      while (performance.now() < end) {
        /* intentional busy-wait: burns time, blocks the UI */
      }
    }, GAP_MS);

    return () => clearInterval(interval);
  }, []);

  return null; // renders nothing; it only degrades the feel
}
