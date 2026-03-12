import { learningSections } from "../data";

export default function LearnPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-green-950 via-green-900 to-emerald-950 text-white">
      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <header className="mb-8 max-w-3xl">
          <h1 className="text-3xl font-black md:text-4xl">Learning Hub</h1>
          <p className="mt-2 text-sm text-emerald-100/85 md:text-base">
            Go beyond the videos with topics organised so you can focus on one area of your money
            at a time.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {learningSections.map((topic) => (
            <article
              key={topic}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-emerald-50"
            >
              <h2 className="text-base font-semibold">{topic}</h2>
              <p className="mt-2 text-emerald-100/80">
                Lessons and companion notes for this topic will live here, so you can work through
                them step by step.
              </p>
            </article>
          ))}
        </section>
      </section>
    </div>
  );
}

