"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { scenes } from "@/content/scenes";
import { PlayToggle } from "./play-toggle";
import { RevealText } from "./reveal-text";
import { useReducedMotion } from "./use-reduced-motion";

/** Hero with three clips. The headline comes in as `children`, so it stays server-rendered. */
export function HeroStage({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const [userChoice, setUserChoice] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();
  // Clips play on their own unless the visitor prefers less motion. The pause button always wins.
  const playing = userChoice ?? !reducedMotion;

  const stageRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const progressRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const video = videoRefs.current[active];
    // Cleanup below already paused the clip, so there is nothing left to do while paused.
    if (!stage || !video || !playing) return;

    // Only the active clip runs, and only while it is on screen, to save battery and data.
    const observer = new IntersectionObserver(([entry]) => {
      // play() rejects when the browser blocks autoplay or a pause interrupts it. The poster stays visible, so there is nothing to handle.
      if (entry.isIntersecting) video.play().catch(() => undefined);
      else video.pause();
    });
    observer.observe(stage);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [active, playing]);

  const show = (index: number) => {
    const video = videoRefs.current[index];
    if (video) video.currentTime = 0;
    setActive(index);
  };

  // Written straight to the DOM: this fires several times a second and does not need a React render.
  const updateProgress = (index: number, video: HTMLVideoElement) => {
    const bar = progressRefs.current[index];
    if (bar && video.duration) bar.style.transform = `scaleX(${video.currentTime / video.duration})`;
  };

  // The deck leans toward the mouse. Written straight to the DOM, because it changes with every mouse move.
  const tilt = (event: React.PointerEvent) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    stageRef.current?.style.setProperty("--tilt-x", `${(event.clientX / window.innerWidth - 0.5) * 16}deg`);
    stageRef.current?.style.setProperty("--tilt-y", `${(0.5 - event.clientY / window.innerHeight) * 12}deg`);
  };

  const resetTilt = () => {
    stageRef.current?.style.removeProperty("--tilt-x");
    stageRef.current?.style.removeProperty("--tilt-y");
  };

  return (
    <section id="top" onPointerMove={tilt} onPointerLeave={resetTilt} className="on-dark relative isolate overflow-hidden bg-night pt-28 pb-16 lg:pt-24 lg:pb-16">
      {scenes.map((scene, index) => (
        <div key={scene.id} aria-hidden="true" className="glow" data-active={index === active} style={{ "--glow-a": scene.glow[0], "--glow-b": scene.glow[1] } as React.CSSProperties} />
      ))}

      <div className="wrap grid items-center gap-x-16 gap-y-12 lg:min-h-[calc(100svh-11rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        {children}

        <div ref={stageRef} className="mx-auto w-full max-w-[24rem] lg:max-w-[min(29rem,54svh)]">
          <div className="stage">
            {scenes.map((scene, index) => (
              // data-position places each card in the stack: 0 is in front, 1 and 2 wait behind it.
              <div key={scene.id} className="stage-card" data-position={(index - active + scenes.length) % scenes.length} aria-hidden={index !== active}>
                <Image src={scene.poster} alt={scene.alt} fill sizes="(min-width: 64rem) 29rem, 24rem" preload={index === 0} className="object-cover" />
                <video ref={(node) => { videoRefs.current[index] = node; }} src={scene.video} muted playsInline preload="none" aria-hidden="true" onTimeUpdate={(event) => updateProgress(index, event.currentTarget)} onEnded={() => show((index + 1) % scenes.length)} className="absolute inset-0 size-full object-cover" />
              </div>
            ))}
            <p key={active} className="prompt absolute inset-x-3 bottom-3 rounded-xl bg-night/80 p-4 leading-snug backdrop-blur-md"><RevealText className="typed-text">{scenes[active].prompt}</RevealText></p>
          </div>

          <div className="mt-5 flex items-stretch gap-2">
            {scenes.map((scene, index) => (
              <button key={scene.id} type="button" aria-pressed={index === active} onClick={() => show(index)} className="min-h-11 flex-auto text-left text-[0.9375rem] font-medium text-muted aria-pressed:text-white">
                <span className="mb-2 block h-1 overflow-hidden rounded-full bg-white/20">
                  <span ref={(node) => { progressRefs.current[index] = node; }} className={`block h-full origin-left rounded-full bg-white transition-transform duration-300 ease-linear ${index === active ? "" : "invisible"}`} style={{ transform: "scaleX(0)" }} />
                </span>
                {scene.label}
              </button>
            ))}
            <PlayToggle playing={playing} onToggle={() => setUserChoice(!playing)} className="bg-white/10 hover:bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
