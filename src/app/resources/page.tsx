import Link from "next/link";
import { resources } from "../data";

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-green-950 via-green-900 to-emerald-950 text-white">
      <main className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <header className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-300">
            Resources
          </p>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">Free & premium tools</h1>
          <p className="mt-3 max-w-2xl text-sm text-emerald-100/80 md:text-base">
            Send your viewers here from your YouTube description to download planners,
            read guides, and discover deeper step-by-step lessons.
          </p>
        </header>

        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {resources.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col rounded-[24px] border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/20"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-300">
                {item.type}
              </div>
              <h2 className="mt-2 text-xl font-bold">{item.title}</h2>
              <p className="mt-3 flex-1 text-sm text-emerald-100/80">{item.desc}</p>
              <Link
                href={`/resources/${item.slug}`}
                className="mt-5 inline-flex items-center justify-center rounded-xl bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-50 transition hover:bg-emerald-500/35"
              >
                View details
              </Link>
            </article>
          ))}
        </section>

        <div className="mt-10 text-sm text-emerald-100/80">
          <p>
            Tip: mention this page in your videos as{" "}
            <span className="font-semibold text-emerald-50">“link in description &mdash; Smart Money Kenya tools”</span>{" "}
            so viewers learn to always come back here for downloads.
          </p>
        </div>
      </main>
    </div>
  );
}

