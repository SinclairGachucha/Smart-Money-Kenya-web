import Link from "next/link";
import { membershipBenefits } from "../data";

export default function MembershipPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-black md:text-4xl">Join Smart Money Club</h2>
          <p className="mt-2 text-sm text-emerald-100/85 md:text-base">
            For viewers who want deeper financial guidance, premium resources, and a more structured
            path to building wealth.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-emerald-50/90">
            {membershipBenefits.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-yellow-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-emerald-200/80">
            Perfect for viewers who want more than videos and want a guided system.
          </p>
          <Link
            href="/membership"
            className="mt-5 inline-flex rounded-2xl bg-yellow-400 px-6 py-3 text-sm font-bold text-green-950 shadow-lg shadow-yellow-500/30 transition hover:scale-[1.02]"
          >
            Join Membership
          </Link>
        </div>
        <div className="rounded-[26px] border border-white/10 bg-white/5 p-6 text-sm text-emerald-50 shadow-lg shadow-black/30">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-300">
            What members focus on
          </p>
          <p className="mt-3 text-emerald-100/85">
            • Creating calm money plans they can actually follow.
          </p>
          <p className="mt-2 text-emerald-100/85">
            • Building savings cushions before taking big risks.
          </p>
          <p className="mt-2 text-emerald-100/85">
            • Understanding Kenyan investing options well enough to start.
          </p>
        </div>
      </div>
    </section>
  );
}

