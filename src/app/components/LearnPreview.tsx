import Link from "next/link";
import { learningSections } from "../data";

export default function LearnPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black md:text-4xl">Learn More From the Channel</h2>
          <p className="mt-2 text-sm text-emerald-100/85 md:text-base">
            Go beyond the videos with practical lessons and simple guides.
          </p>
        </div>
        <Link
          href="/learn"
          className="hidden text-sm font-semibold text-yellow-300 underline-offset-4 hover:underline md:inline"
        >
          Explore Learning Hub
        </Link>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {learningSections.map((topic) => (
          <article
            key={topic}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-emerald-50"
          >
            {topic}
          </article>
        ))}
      </div>

      <div className="mt-4 md:hidden">
        <Link
          href="/learn"
          className="text-sm font-semibold text-yellow-300 underline-offset-4 hover:underline"
        >
          Explore Learning Hub
        </Link>
      </div>
    </section>
  );
}

