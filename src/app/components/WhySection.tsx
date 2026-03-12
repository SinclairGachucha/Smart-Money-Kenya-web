export default function WhySection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-black md:text-4xl">Why Smart Money Kenya</h2>
        <p className="mt-2 text-sm text-emerald-100/85 md:text-base">
          Smart Money Kenya exists to make personal finance easier to understand and apply for
          people living and working in Kenya.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-emerald-50">
          <h3 className="text-base font-semibold text-yellow-300">Built for Kenyan realities</h3>
          <p className="mt-2 text-emerald-100/80">
            The tools and lessons are designed with Kenyan salaries, side hustles, and daily
            financial challenges in mind.
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-emerald-50">
          <h3 className="text-base font-semibold text-yellow-300">Simple enough for beginners</h3>
          <p className="mt-2 text-emerald-100/80">
            No complicated jargon. Just practical steps you can start using immediately.
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-emerald-50">
          <h3 className="text-base font-semibold text-yellow-300">
            Based on real channel lessons
          </h3>
          <p className="mt-2 text-emerald-100/80">
            Everything here expands on the ideas shared in the YouTube videos so viewers can go
            deeper and take action.
          </p>
        </article>
      </div>
    </section>
  );
}

