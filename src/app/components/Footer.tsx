import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-emerald-100/85 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-300">
            SMART MONEY KENYA
          </p>
          <p className="mt-1 text-sm font-semibold text-emerald-50">Building wealth together</p>
          <p className="mt-1 text-xs text-emerald-200/80">
            Practical personal finance tools, lessons, and resources for Kenya and East Africa.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <Link href="/privacy" className="hover:text-yellow-300">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-yellow-300">
            Terms
          </Link>
          <Link href="/contact" className="hover:text-yellow-300">
            Contact
          </Link>
          <Link
            href="https://www.youtube.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-yellow-300"
          >
            YouTube Channel
          </Link>
        </div>
        <p className="text-xs text-emerald-300/70">
          © 2026 Smart Money Kenya. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

