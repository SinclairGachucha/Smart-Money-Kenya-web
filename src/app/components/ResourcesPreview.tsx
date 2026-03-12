import { freeTools } from "../data";

export default function ResourcesPreview() {
  const tools = [
    {
      title: "Kenya Budget Planner",
      desc: "Track income, expenses, savings, and debt in one place.",
    },
    {
      title: "Savings Tracker",
      desc: "Stay motivated as you work toward your savings goals.",
    },
    {
      title: "Debt Payoff Sheet",
      desc: "Organize your repayment plan and reduce financial stress.",
    },
    {
      title: "KES 1,000 Investing Guide",
      desc: "A beginner-friendly guide for starting small and learning consistently.",
    },
  ];

  // Ensure the titles align with the freeTools list used elsewhere.
  void freeTools;

  return (
    <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-black md:text-4xl">Free Money Tools</h2>
        <p className="mt-2 text-sm text-emerald-100/85 md:text-base">
          Start with these free resources to build better money habits.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <article
            key={tool.title}
            className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-emerald-50 shadow-lg shadow-black/20"
          >
            <h3 className="text-base font-semibold">{tool.title}</h3>
            <p className="mt-2 flex-1 text-emerald-100/80">{tool.desc}</p>
            <button
              type="button"
              className="mt-4 inline-flex cursor-not-allowed items-center justify-center rounded-2xl bg-yellow-400 px-4 py-2 text-xs font-bold text-green-950"
            >
              Download Tool
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

