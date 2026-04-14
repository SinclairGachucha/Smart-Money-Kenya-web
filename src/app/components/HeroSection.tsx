"use client";

export default function HeroSection() {
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = (formData.get("email")?.toString() ?? "").trim();

    try {
      const res = await fetch("/api/free-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        // Keep UI simple; you can surface errors later if you want.
        return;
      }

      const data = (await res.json()) as { ok: boolean; downloadUrl?: string | null };
      const successMessage = form.querySelector<HTMLParagraphElement>(
        "[data-success-message]",
      );
      if (successMessage) {
        successMessage.hidden = false;
      }

      // If we have a download URL, update the download link.
      if (data.downloadUrl) {
        const downloadLink = form.querySelector<HTMLAnchorElement>("[data-download-link]");
        if (downloadLink) {
          downloadLink.href = data.downloadUrl;
          downloadLink.hidden = false;
        }
      }
    } catch {
      // Ignore network errors for now.
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 md:grid md:grid-cols-2 md:items-center md:gap-12 md:py-20">
      <div>
        <h1 className="text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
          Get the <span className="text-yellow-300">Free Kenya Budget Planner</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm text-emerald-100/85 md:text-base">
          Track your income, expenses, savings, and debt with a simple planner built for Kenyan
          salaries, side hustles, and beginners who want to take control of their money.
        </p>

        <form
          id="planner"
          className="mt-6 space-y-3 rounded-2xl bg-black/40 p-4 text-sm shadow-lg shadow-black/40 md:p-5"
          onSubmit={handleSubmit}
        >
          <label htmlFor="hero-email" className="block text-xs font-semibold text-emerald-100">
            Enter your email address
          </label>
          <div className="mt-1 flex flex-col gap-3 md:flex-row">
            <input
              id="hero-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full flex-1 rounded-2xl border border-white/20 bg-black/60 px-3 py-2 text-sm text-white outline-none ring-emerald-400/60 placeholder:text-emerald-200/60 focus:border-emerald-300 focus:ring-2"
              placeholder="Enter your email address"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-yellow-400 px-4 py-2.5 text-sm font-bold text-green-950 shadow-lg shadow-yellow-500/30 transition hover:scale-[1.02] md:w-auto"
            >
              Get Free Planner
            </button>
          </div>
          <p className="text-[11px] text-emerald-200/80">
            Free instant access. No spam. Just practical money tools for Kenya.
          </p>
          <p
            data-success-message
            className="text-[11px] font-semibold text-emerald-200"
            hidden
          >
            Your free planner is on the way. Check your email and start building better money habits
            today.
          </p>
          <a
            data-download-link
            hidden
            href="#"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex w-full items-center justify-center rounded-2xl bg-yellow-400 px-4 py-2.5 text-sm font-bold text-green-950 shadow-lg shadow-yellow-500/30 transition hover:scale-[1.02]"
          >
            Download Free Planner
          </a>
        </form>

        <button
          type="button"
          onClick={() => window.open("https://www.youtube.com", "_blank", "noreferrer")}
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl border border-yellow-400/40 bg-yellow-400/10 px-6 py-3 text-sm font-semibold text-yellow-200 transition hover:bg-yellow-400/20"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-yellow-300 text-[11px] font-bold text-green-950">
            ▶
          </span>
          Watch Latest Video
        </button>

        <section className="mt-6 max-w-xl text-sm text-emerald-100/85">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-300">
            Trusted by viewers of Smart Money Kenya
          </p>
          <p className="mt-2">
            This planner was created to help you apply the money lessons taught on the Smart Money
            Kenya YouTube channel in a practical, simple, and consistent way.
          </p>
        </section>
      </div>

      <div className="mt-10 space-y-4 md:mt-0">
        <div className="rounded-[26px] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/40">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-300">
            Free Planner Preview
          </p>
          <h2 className="mt-2 text-xl font-bold">Kenya Budget Planner</h2>
          <p className="mt-2 text-sm text-emerald-100/85">
            A simple, visual way to see what&apos;s coming in, what&apos;s going out, and how your
            goals are progressing each month.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-emerald-50">
            <div className="rounded-xl bg-black/30 p-3">Monthly income & bills</div>
            <div className="rounded-xl bg-black/30 p-3">Savings & emergency fund targets</div>
            <div className="rounded-xl bg-black/30 p-3">Debt payoff overview</div>
            <div className="rounded-xl bg-black/30 p-3">KES 1,000 investing starter path</div>
          </div>
        </div>
      </div>
    </section>
  );
}

