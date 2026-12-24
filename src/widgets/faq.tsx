import { faqs } from "@/content/site";

export function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[2fr_3fr]">
        <h2 className="heading max-w-[10ch]">Questions before you buy</h2>
        <div>
          {/* Native <details> opens and closes without any JavaScript. */}
          {faqs.map((item) => (
            <details key={item.q} className="faq border-b border-night/15">
              <summary className="flex list-none items-center justify-between gap-6 py-5 text-lg font-medium hover:text-blue">
                {item.q}
                <svg aria-hidden="true" viewBox="0 0 20 20" className="faq-mark size-5 shrink-0 transition-transform"><path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="2" /></svg>
              </summary>
              <p className="max-w-[62ch] pb-6 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
