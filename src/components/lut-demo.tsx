"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import film from "@/assets/gallery/film.jpg";
import { useReducedMotion } from "./use-reduced-motion";

const SWEEP_MS = 2200;

// CSS filters imitate a LUT, so every look uses the same single image download.
const looks = [
  { name: "Warm", filter: "sepia(0.45) saturate(1.7) contrast(1.1) brightness(1.15)" },
  { name: "Cold", filter: "saturate(1.25) contrast(1.15) hue-rotate(28deg) brightness(1.1)" },
  { name: "Mono", filter: "grayscale(1) contrast(1.35) brightness(1.15)" },
] as const;

type Look = (typeof looks)[number];

export function LutDemo() {
  const [look, setLook] = useState<Look>(looks[0]);
  const reducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const stopSwing = useRef<() => void>(undefined);

  // Goes to a CSS variable instead of React state: it changes on every frame, and a render each time would be wasted work.
  const moveSplit = (percent: number) => frameRef.current?.style.setProperty("--split", `${percent}%`);

  // The handle swings once when the picture comes into view, to show that it can be dragged. Any input stops it.
  useEffect(() => {
    const node = frameRef.current;
    if (!node || reducedMotion) return;

    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[entries.length - 1].isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const swing = (now: number) => {
        const progress = Math.min(Math.max((now - start) / SWEEP_MS, 0), 1);
        // One full sine wave starts and ends at 50, so the handle never jumps.
        moveSplit(50 + 36 * Math.sin(progress * Math.PI * 2));
        if (progress < 1) frame = requestAnimationFrame(swing);
      };
      frame = requestAnimationFrame(swing);
    }, { threshold: 0.7 });
    observer.observe(node);

    const stop = () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    stopSwing.current = stop;
    return stop;
  }, [reducedMotion]);

  return (
    <figure>
      <div ref={frameRef} onPointerDown={() => stopSwing.current?.()} className="lut-frame relative aspect-[761/450] overflow-hidden rounded-2xl">
        {/* The same picture twice: the top copy has the color filter and is clipped at the handle. */}
        <Image src={film} alt="Woman in a yellow raincoat on a rainy street, shown with and without a color preset" fill sizes="(min-width: 64rem) 40rem, 100vw" className="object-cover saturate-[0.55]" />
        <div className="absolute inset-0" style={{ filter: look.filter, clipPath: "inset(0 0 0 var(--split, 50%))" }}><Image src={film} alt="" fill sizes="(min-width: 64rem) 40rem, 100vw" className="object-cover" /></div>
        <div aria-hidden="true" className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: "var(--split, 50%)" }}>
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-white text-night"><svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 5l-5 5 5 5M13 5l5 5-5 5" /></svg></span>
        </div>
        {/* An invisible native range input covers the picture, which gives us mouse, touch and keyboard support for free. */}
        <input type="range" min={0} max={100} defaultValue={50} onChange={(event) => { stopSwing.current?.(); moveSplit(event.currentTarget.valueAsNumber); }} aria-label="Compare the picture before and after the color preset" className="lut-range" />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {looks.map((option) => (
          <button key={option.name} type="button" aria-pressed={option === look} onClick={() => setLook(option)} className="min-h-11 rounded-full bg-white/10 px-5 font-medium hover:bg-white/20 aria-pressed:bg-white aria-pressed:text-night">{option.name}</button>
        ))}
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-muted">Drag to see what a LUT does. These looks are examples, not files from the library.</figcaption>
    </figure>
  );
}
