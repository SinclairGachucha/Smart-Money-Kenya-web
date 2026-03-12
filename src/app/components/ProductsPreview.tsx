import Link from "next/link";
import { premiumProducts } from "../data";

export default function ProductsPreview() {
  const copyByTitle: Record<string, string> = {
    "Smart Budget Toolkit":
      "More advanced budgeting templates, savings systems, and planning sheets.",
    "Kenya Investing Starter Pack":
      "A beginner-focused investing pack covering MMFs, SACCOs, Treasury Bills, and simple investing systems.",
    "Wealth Builder System":
      "A complete personal finance toolkit for people serious about saving, investing, and building long-term wealth.",
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black md:text-4xl">Premium Money Tools</h2>
          <p className="mt-2 text-sm text-emerald-100/85 md:text-base">
            Ready to go deeper? Get practical toolkits designed to help you build stronger financial
            systems.
          </p>
        </div>
        <Link
          href="/products"
          className="hidden text-sm font-semibold text-yellow-300 underline-offset-4 hover:underline md:inline"
        >
          View all products
        </Link>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {premiumProducts.map((product) => (
          <article
            key={product.title}
            className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-emerald-50 shadow-lg shadow-black/20"
          >
            <h3 className="text-lg font-bold">{product.title}</h3>
            <p className="mt-1 text-2xl font-black text-yellow-300">{product.price}</p>
            <p className="mt-2 flex-1 text-emerald-100/80">
              {copyByTitle[product.title] ?? "Practical templates and systems to support your money goals."}
            </p>
            <button
              type="button"
              className="mt-4 inline-flex cursor-not-allowed items-center justify-center rounded-2xl bg-yellow-400 px-4 py-2 text-xs font-bold text-green-950"
            >
              {product.title === "Smart Budget Toolkit"
                ? "View Toolkit"
                : product.title === "Kenya Investing Starter Pack"
                ? "View Pack"
                : "View System"}
            </button>
          </article>
        ))}
      </div>

      <div className="mt-4 md:hidden">
        <Link
          href="/products"
          className="text-sm font-semibold text-yellow-300 underline-offset-4 hover:underline"
        >
          View all products
        </Link>
      </div>
    </section>
  );
}

