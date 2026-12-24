import { CountUp } from "@/components/count-up";
import { LutDemo } from "@/components/lut-demo";
import { library } from "@/content/site";

export function Library() {
  return (
    <section id="library" className="on-dark section bg-night">
      <div className="wrap grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1.15fr_1fr]">
        <LutDemo />
        <div>
          <h2 className="heading">100,000+ editing templates come with the monthly plan</h2>
          <p className="mt-4 max-w-[52ch] text-muted">Professionally designed templates and packs, with unlimited downloads. Drag them into the editing software you already use.</p>
          <dl className="mt-8">
            {library.map((item) => (
              <div key={item.name} className="flex items-baseline justify-between border-t border-white/15 py-3">
                <dt>{item.name}</dt>
                <dd className="text-xl font-semibold"><CountUp value={item.count} />+</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
