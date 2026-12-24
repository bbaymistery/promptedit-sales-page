import Image from "next/image";
import effects from "@/assets/hero/effects.jpg";

export function Closing() {
  return (
    <section className="section pt-0 lg:pt-0">
      <div className="wrap">
        <div className="closing-card on-dark grid overflow-hidden rounded-3xl bg-night md:grid-cols-2">
          <div className="flex flex-col items-start justify-center gap-6 p-8 lg:p-16">
            <h2 className="heading max-w-[16ch]">Start with $110 in credits for $98</h2>
            <p className="max-w-[40ch] text-muted">One payment, no subscription. Unused credits can be refunded within 30 days.</p>
            <a href="#pricing" className="button">Choose your credits</a>
          </div>
          {/* The picture is decorative here: the gallery above already describes it. */}
          <div className="relative min-h-64 lg:min-h-96"><Image src={effects} alt="" fill sizes="(min-width: 48rem) 40rem, 100vw" className="closing-image object-cover object-[50%_35%]" /></div>
        </div>
      </div>
    </section>
  );
}
