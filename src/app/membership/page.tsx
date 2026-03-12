import { membershipBenefits, plans } from "../data";

export default function MembershipPage() {
  const featured = plans[1] ?? plans[0];

  return (
    <div className="min-h-screen bg-linear-to-b from-green-950 via-green-900 to-emerald-950 text-white">
      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <header className="mb-8 max-w-3xl">
          <h1 className="text-3xl font-black md:text-4xl">Smart Money Club</h1>
          <p className="mt-2 text-sm text-emerald-100/85 md:text-base">
            For viewers who want deeper financial guidance, premium resources, and a more structured
            path to building wealth.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[1.3fr,1fr]">
          <section>
            <h2 className="text-xl font-bold text-emerald-50">Membership benefits</h2>
            <ul className="mt-4 space-y-3 text-sm text-emerald-50/90">
              {membershipBenefits.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-yellow-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-emerald-200/80">
              Perfect for viewers who want more than videos and want a guided system.
            </p>
          </section>

          <section className="rounded-[26px] border border-white/10 bg-white/5 p-6 text-sm text-emerald-50 shadow-lg shadow-black/30">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-300">
              Featured offer
            </p>
            <h2 className="mt-2 text-xl font-bold">{featured.name}</h2>
            <p className="mt-1 text-3xl font-black text-yellow-300">{featured.price}</p>
            <ul className="mt-4 space-y-2">
              {featured.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-5 inline-flex cursor-not-allowed items-center justify-center rounded-2xl bg-yellow-400/40 px-4 py-2 text-xs font-semibold text-green-950"
            >
              Join Membership
            </button>
          </section>
        </div>
      </section>
    </div>
  );
}

