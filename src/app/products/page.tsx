import Link from "next/link";
import { premiumProducts } from "../data";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-green-950 via-green-900 to-emerald-950 text-white">
      <main className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <header className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-300">
            Products
          </p>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">Premium products</h1>
          <p className="mt-3 max-w-2xl text-sm text-emerald-100/80 md:text-base">
            A simple list of premium templates and systems you can offer to your Smart Money Kenya audience.
            Later you can connect each one to its own checkout or detailed sales page.
          </p>
        </header>

        <section className="space-y-4">
          {premiumProducts.map((product) => (
            <div
              key={product.title}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-emerald-50"
            >
              <div>
                <div className="font-semibold">{product.title}</div>
                <div className="text-xs text-emerald-100/70">
                  Ideal for Kenyan salary earners and side hustlers who want a ready-made system.
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-lg font-black text-yellow-300">{product.price}</div>
                <span className="text-xs text-emerald-100/70">Coming soon</span>
              </div>
            </div>
          ))}
        </section>

        <div className="mt-10 text-sm text-emerald-100/80">
          <p>
            When you&apos;re ready, you can turn each item into a full product page or connect it to your checkout
            platform, and keep this page as the simple overview list.
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="text-sm font-semibold text-emerald-100 hover:text-emerald-50"
          >
            ← Back to homepage
          </Link>
        </div>
      </main>
    </div>
  );
}

