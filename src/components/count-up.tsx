"use client";

import { useEffect, useRef } from "react";

const DURATION_MS = 1800;
const format = new Intl.NumberFormat("en-US");

/**
 * Counts from 0 to `value` the first time it scrolls into view.
 * The server sends the final number, so search engines and visitors without JavaScript still see it.
 */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const count = (start: number) => (now: number) => {
      const progress = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
      // Ease out, so the number slows down as it reaches the total.
      node.textContent = format.format(Math.round(value * (1 - (1 - progress) ** 4)));
      if (progress < 1) frame = requestAnimationFrame(count(start));
    };

    const observer = new IntersectionObserver((entries) => {
      // Fast scrolling can deliver several entries at once. Only the newest one is still true.
      const entry = entries[entries.length - 1];
      if (!entry.isIntersecting) {
        // Still below the screen: reset now, so the visitor never sees the final number jump back to 0.
        if (entry.boundingClientRect.top > 0) node.textContent = "0";
        return;
      }
      observer.disconnect();
      frame = requestAnimationFrame(count(performance.now()));
    }, { rootMargin: "0px 0px -5% 0px" });
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = format.format(value);
    };
  }, [value]);

  // Screen readers get the final number once instead of every step of the animation.
  return (
    <>
      <span className="sr-only">{format.format(value)}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">{format.format(value)}</span>
    </>
  );
}
