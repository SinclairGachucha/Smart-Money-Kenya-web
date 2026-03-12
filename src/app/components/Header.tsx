"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/resources", label: "Resources" },
  { href: "/learn", label: "Learn" },
  { href: "/products", label: "Products" },
  { href: "/membership", label: "Membership" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-green-950/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-2xl font-black tracking-wide text-yellow-300">
            SMART MONEY KENYA
          </span>
          <span className="text-xs text-emerald-200">Building wealth together</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition hover:text-yellow-300 ${
                pathname === item.href ? "text-yellow-300" : "text-emerald-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#planner"
          className="hidden rounded-2xl bg-yellow-400 px-4 py-2 text-sm font-bold text-green-950 shadow-lg shadow-yellow-500/20 transition hover:scale-[1.02] md:inline-flex"
        >
          Get Free Planner
        </Link>
      </div>
    </header>
  );
}

