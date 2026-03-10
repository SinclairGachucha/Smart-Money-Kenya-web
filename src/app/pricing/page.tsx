import { plans } from "../data";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-green-950 via-green-900 to-emerald-950 text-white">
      <main className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <header className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-300">
            Pricing
          </p>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">Membership & product tiers</h1>
          <p className="mt-3 text-sm text-emerald-100/80 md:text-base">
            Start with a free tier to build trust, then invite your most serious viewers into premium lessons and
            coaching. You can plug in your actual checkout links later.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.slug}
              id={plan.slug}
              className="flex flex-col rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20"
            >
              <div className="text-sm font-semibold text-emerald-200">{plan.name}</div>
              <div className="mt-2 text-4xl font-black text-yellow-300">{plan.price}</div>
              <ul className="mt-5 flex-1 space-y-3 text-sm text-emerald-50/90">
                {plan.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
              <button className="mt-6 w-full rounded-2xl bg-yellow-400 px-5 py-3 text-sm font-bold text-green-950 transition hover:scale-[1.02]">
                {plan.cta}
              </button>
            </article>
          ))}
        </section>

        <p className="mt-10 max-w-2xl text-sm text-emerald-100/80 md:text-base">
          Later, you can swap these buttons for real checkout links (Mpesa, card payments, or your course platform) and
          use this page as the main link from your YouTube descriptions.
        </p>
      </main>
    </div>
  );
}

