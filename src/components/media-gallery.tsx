"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import clone from "@/assets/gallery/clone.jpg";
import poster from "@/assets/gallery/poster.jpg";
import reel from "@/assets/gallery/reel.jpg";
import social from "@/assets/gallery/social.jpg";
import thumbnail from "@/assets/gallery/thumbnail.jpg";
import ad from "@/assets/hero/ad.jpg";
import effects from "@/assets/hero/effects.jpg";
import { PlayToggle } from "./play-toggle";
import { useReducedMotion } from "./use-reduced-motion";

interface Item {
  label: string;
  image: StaticImageData;
  alt: string;
  /** Shortened from the prompt that made this picture. */
  prompt: string;
  video?: string;
}

const rows: readonly (readonly Item[])[] = [
  // The two videos sit next to each other, so the moving pictures read as one group.
  [
    { label: "Video ads", image: ad, alt: "Orange soda bottle surrounded by splashing juice and orange slices", prompt: "The bottle bursts through a splash of juice with orange slices frozen in mid-air.", video: "/videos/ad.mp4" },
    { label: "Visual effects", image: effects, alt: "Giant whale made of light above a city at night", prompt: "An enormous whale made of glowing blue particles swims between city skyscrapers at night.", video: "/videos/effects.mp4" },
    { label: "Graphic design", image: poster, alt: "Geometric poster of a yellow saxophone with the title Night Jazz", prompt: "A screen-printed music festival poster made from large geometric shapes that form a saxophone." },
  ],
  [
    { label: "Social posts", image: social, alt: "Breakfast plate arranged as a smiling face with eggs, berries and a croissant", prompt: "A breakfast table arranged as a smiling face: fried eggs for eyes, a croissant for the smile, berries for hair." },
    { label: "YouTube thumbnails", image: thumbnail, alt: "Surprised man holding a tiny glowing city next to the words I built a city", prompt: "A surprised young man holds a tiny glowing city in his hands. Solid bright blue background, strong rim light, crisp cutout look." },
    { label: "Reels", image: reel, alt: "Dancer in red streetwear jumping inside an empty swimming pool", prompt: "A dancer in loose red streetwear jumps in mid-air inside an empty swimming pool." },
    { label: "AI clones", image: clone, alt: "Studio portrait of a presenter in a green sweater looking into the camera", prompt: "A studio portrait of a woman with short dark hair and a green knit sweater, looking directly into the camera." },
  ],
];

/** The heading comes in as `children`, so it stays server-rendered next to the pause button. */
export function MediaGallery({ children }: { children: React.ReactNode }) {
  const [userChoice, setUserChoice] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();
  const playing = userChoice ?? !reducedMotion;
  const [openPrompt, setOpenPrompt] = useState<string | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videos = galleryRef.current?.querySelectorAll("video") ?? [];

    // Pause right away instead of waiting for the observer, so the button feels instant.
    if (!playing) {
      videos.forEach((video) => video.pause());
      return;
    }

    // Each video runs only while it is on screen, to save battery and data.
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!(target instanceof HTMLVideoElement)) continue;
        // play() rejects when autoplay is blocked. The picture stays visible, so there is nothing to handle.
        if (isIntersecting) target.play().catch(() => undefined);
        else target.pause();
      }
    });
    videos.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, [playing]);

  return (
    <>
      <div className="flex items-end justify-between gap-6">
        {children}
        <PlayToggle playing={playing} onToggle={() => setUserChoice(!playing)} className="bg-night/8 hover:bg-night/15" />
      </div>
      <div ref={galleryRef} className="gallery mt-8 lg:mt-10">
        {rows.map((row) => (
          <div key={row[0].label} className="gallery-row">
            {row.map((item) => (
              // --ratio gives every picture its own share of the row, so a row has one height and nothing is cropped or stretched.
              <figure key={item.label} className={`gallery-item ${item.image.width > item.image.height ? "gallery-wide" : ""}`} style={{ "--ratio": item.image.width / item.image.height } as React.CSSProperties}>
                <div className="gallery-media">
                  <Image src={item.image} alt={item.alt} fill sizes="(min-width: 48rem) 40rem, 90vw" className="object-cover" />
                  {item.video && <video src={item.video} muted loop playsInline preload="none" aria-hidden="true" className="absolute inset-0 size-full object-cover" />}
                  <p className="gallery-prompt" data-open={openPrompt === item.label}>{item.prompt}</p>
                </div>
                <figcaption className="mt-1 flex items-center justify-between gap-2 text-[0.9375rem] text-muted">
                  {item.label}
                  {/* Hovering the picture shows the prompt too. The button makes it work for touch and keyboard. */}
                  <button type="button" aria-expanded={openPrompt === item.label} aria-label={`Prompt for ${item.label}`} onClick={() => setOpenPrompt(openPrompt === item.label ? null : item.label)} className="min-h-9 font-medium text-blue hover:underline">Prompt</button>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
