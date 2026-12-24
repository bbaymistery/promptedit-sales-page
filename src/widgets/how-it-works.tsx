import { steps, subscriptions } from "@/content/site";

export function HowItWorks() {
  return (
    <section className="section bg-mist-light">
      <div className="wrap grid items-center gap-x-20 gap-y-12 lg:grid-cols-2">
        <div>
          <h2 className="heading">One balance instead of a stack of subscriptions</h2>
          <ol className="steps mt-8 space-y-6">
            {steps.map((step, index) => (
              <li key={step.title} className="step flex gap-4" style={{ "--i": index } as React.CSSProperties}>
                <span aria-hidden="true" className="step-number grid size-9 shrink-0 place-items-center rounded-full bg-blue font-semibold text-white">{index + 1}</span>
                <div>
                  <h3 className="pt-1 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 max-w-[44ch] text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="compare overflow-hidden rounded-3xl bg-white">
          <div className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold">Subscribing to each tool</h3>
            <dl className="mt-4 grid gap-x-6 sm:grid-cols-2">
              {subscriptions.map((tool, index) => (
                <div key={tool.name} className="flex items-center justify-between gap-2 border-b border-night/10 py-2.5" style={{ "--i": index } as React.CSSProperties}>
                  <dt>{tool.name}</dt>
                  <dd className="strike text-muted">{tool.price}/mo</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="compare-offer flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-blue px-6 py-5 text-white sm:px-8">
            <p className="text-lg font-semibold">One PromptEdit balance</p>
            <p className="text-lg font-semibold">$110 in credits for $98</p>
          </div>
        </div>
      </div>
    </section>
  );
}
