export default function PlannerBenefits() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-black md:text-4xl">What&apos;s Inside the Free Planner</h2>
        <p className="mt-2 text-sm text-emerald-100/85 md:text-base">
          Everything you need to start managing your money better, even on a low income.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <article className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-emerald-50">
          <h3 className="text-base font-semibold text-yellow-300">Monthly Budget Sheet</h3>
          <p className="mt-2 text-emerald-100/80">
            Plan how much comes in, where it goes, and what you can improve each month.
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-emerald-50">
          <h3 className="text-base font-semibold text-yellow-300">Savings Tracker</h3>
          <p className="mt-2 text-emerald-100/80">
            Set savings goals and monitor your progress step by step.
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-emerald-50">
          <h3 className="text-base font-semibold text-yellow-300">Debt Payoff Section</h3>
          <p className="mt-2 text-emerald-100/80">
            Track balances, due dates, and repayments so you can reduce debt with clarity.
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-emerald-50">
          <h3 className="text-base font-semibold text-yellow-300">Simple Money Review</h3>
          <p className="mt-2 text-emerald-100/80">
            Review your monthly habits and spot the leaks slowing your financial growth.
          </p>
        </article>
      </div>
    </section>
  );
}

