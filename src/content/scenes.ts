import type { StaticImageData } from "next/image";
import adPoster from "@/assets/hero/ad.jpg";
import effectsPoster from "@/assets/hero/effects.jpg";
import filmPoster from "@/assets/hero/film.jpg";

export interface Scene {
  id: string;
  label: string;
  /** Taken from the prompt that was used to animate this clip. */
  prompt: string;
  video: string;
  /** First frame of the video, so nothing jumps when playback starts. */
  poster: StaticImageData;
  alt: string;
  /** Two colors picked from the clip. They light the page behind it. */
  glow: readonly [string, string];
}

export const scenes: readonly Scene[] = [
  { id: "film", label: "Film", prompt: "Slow cinematic push-in toward the woman in the yellow raincoat. Light mist drifts across the street.", video: "/videos/film.mp4", poster: filmPoster, alt: "Woman in a yellow raincoat on a wet street at dusk, looking toward a lit grocery store", glow: ["#1d5c86", "#b8741c"] },
  { id: "ad", label: "Ad", prompt: "Slow-motion product commercial. Juice and orange slices float around the bottle and droplets catch the light.", video: "/videos/ad.mp4", poster: adPoster, alt: "Orange soda bottle surrounded by splashing juice and orange slices", glow: ["#d94a00", "#ff9d1f"] },
  { id: "effects", label: "Visual effects", prompt: "The giant whale of glowing blue particles swims slowly between the skyscrapers. Epic scale.", video: "/videos/effects.mp4", poster: effectsPoster, alt: "Giant whale made of blue light above a city at night, watched by three people on a rooftop", glow: ["#14407f", "#1d5f96"] },
];
