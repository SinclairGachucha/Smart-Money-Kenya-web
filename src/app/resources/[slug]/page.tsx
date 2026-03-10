import Link from "next/link";
import { notFound } from "next/navigation";
import { resources } from "../../data";

type ResourcePageProps = {
  params: {
    slug: string;
  };
};

export default function ResourcePage({ params }: ResourcePageProps) {
  const resource = resources.find((item) => item.slug === params.slug);

  if (!resource) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-green-950 via-green-900 to-emerald-950 text-white">
      <main className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <Link
          href="/resources"
          className="inline-flex items-center text-sm text-emerald-100/80 hover:text-emerald-50"
        >
          ← Back to resources
        </Link>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-300">
            {resource.type}
          </p>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">{resource.title}</h1>
          <p className="mt-3 text-sm text-emerald-100/85 md:text-base">{resource.desc}</p>
        </header>

        <section className="mt-8 space-y-4 text-sm text-emerald-50/90 md:text-base">
          <p>
            This is a placeholder detail page for{" "}
            <span className="font-semibold text-emerald-50">{resource.title}</span>. You can turn it into a full lesson,
            download page, or companion notes for a specific YouTube video.
          </p>
          <p>
            For example, embed a checkout link, add a “how to use this tool” section, or drop links to related videos
            and articles.
          </p>
        </section>

        <div className="mt-10 rounded-2xl border border-emerald-400/30 bg-black/40 p-5 text-sm text-emerald-100/90">
          <h2 className="text-base font-semibold text-emerald-50">Next step</h2>
          <p className="mt-2">
            Once you set up your email service or payment flow, you can replace this box with a download button, form,
            or checkout widget.
          </p>
        </div>
      </main>
    </div>
  );
}

