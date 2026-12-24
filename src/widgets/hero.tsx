import { HeroStage } from "@/components/hero-stage";

/** The heading is passed into HeroStage as children, so it stays server-rendered next to the videos. */
export function Hero() {
  return (
    <HeroStage>
      <div className="hero-copy">
        <h1 className="text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.025em] text-balance">Every major AI tool, <span className="whitespace-nowrap">one balance</span></h1>
        <p className="mt-5 max-w-[46ch] text-lg text-white/85">Make images, video and audio with Veo, Kling, ElevenLabs and more. Buy credits, spend them on any tool, and skip the subscriptions.</p>
        <a href="#pricing" className="button mt-8">Get $110 in credits for $98</a>
      </div>
    </HeroStage>
  );
}
