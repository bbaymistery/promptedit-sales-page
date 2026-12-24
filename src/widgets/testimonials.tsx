import { RevealText } from "@/components/reveal-text";
import { testimonials } from "@/content/site";

export function Testimonials() {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="heading">What template library members say</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3 lg:gap-12">
          {testimonials.map((item) => (
            <figure key={item.name} className="flex flex-col justify-between gap-6">
              <blockquote className="text-xl leading-snug"><RevealText>{`“${item.quote}”`}</RevealText></blockquote>
              <figcaption className="text-[0.9375rem]"><span className="font-semibold">{item.name}</span><span className="block text-muted">{item.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
