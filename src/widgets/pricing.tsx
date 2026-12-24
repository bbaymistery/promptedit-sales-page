import { CHECKOUT_URL } from "@/content/site";

interface OfferProps {
  title: string;
  price: string;
  unit: string;
  gets: string;
  points: readonly string[];
  action: string;
  /** The monthly plan is highlighted because it includes everything in the credit pack and the library. */
  highlighted?: boolean;
}

function Offer({ title, price, unit, gets, points, action, highlighted = false }: OfferProps) {
  return (
    <article className={`flex flex-col rounded-3xl p-7 sm:p-9 ${highlighted ? "bg-blue text-white" : "bg-mist-light"}`}>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-4 flex flex-wrap items-baseline gap-2">
        <span className="text-6xl leading-none font-semibold tracking-[-0.03em]">{price}</span>
        <span className="font-medium">{unit}</span>
      </p>
      <p className="mt-6 text-xl font-semibold">{gets}</p>
      <ul className="mt-4 mb-8 space-y-2">
        {points.map((point) => (
          <li key={point} className="flex gap-3">
            <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m3 10.5 4.5 4.5L17 5" /></svg>
            {point}
          </li>
        ))}
      </ul>
      {/* mt-auto keeps both buttons on the same line when one card has a longer list. */}
      <a href={CHECKOUT_URL} className={`button mt-auto ${highlighted ? "button-white" : ""}`}>{action}</a>
    </article>
  );
}

// Kept outside the JSX so each <Offer> stays on one readable line.
const creditPackPoints = ["Spend credits on any AI tool on the site", "Buy more whenever you run out", "No subscription"];
const monthlyPlanPoints = ["10% off whenever you buy extra credits", "Unlimited downloads from 100,000+ editing templates", "Faster generation, and several generations at once", "Cancel at any time"];

export function Pricing() {
  return (
    <section id="pricing" className="section overflow-x-clip">
      <div className="wrap">
        <h2 className="heading max-w-[18ch]">Pay once, or save more every month</h2>
        <div className="offers mt-10 grid gap-5 lg:grid-cols-2">
          <Offer title="Credit pack" price="$98" unit="one payment" gets="$110 in AI credits" points={creditPackPoints} action="Get $110 in credits" />
          <Offer title="Monthly plan" price="$39" unit="a month" gets="$49 in AI credits every month" points={monthlyPlanPoints} action="Start the monthly plan" highlighted />
        </div>
        <p className="mt-6 max-w-[62ch] text-muted">
          <strong className="text-night">30-day money-back guarantee.</strong> Get a full refund on unused credits within 30 days of purchase. Credits you have already spent can’t be refunded.
        </p>
      </div>
    </section>
  );
}
