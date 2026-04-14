"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      style={{
        backgroundColor: "var(--primary)",
        borderBottom: "1px solid var(--primary-light)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <nav
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "68px",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "18px",
                color: "#ffffff",
                letterSpacing: "0.02em",
              }}
            >
              SMART MONEY KENYA
            </span>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "11px",
                color: "var(--accent-light)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Building wealth together
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
          className="desktop-nav"
        >
          {[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "Learn", href: "/learn" },
            { label: "Products", href: "/products" },
            { label: "Membership", href: "/membership" },
          ].map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link${active ? " nav-link--active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/#planner"
            style={{
              backgroundColor: "var(--accent)",
              color: "#ffffff",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 600,
              padding: "10px 20px",
              borderRadius: "8px",
              marginLeft: "8px",
              transition: "background-color 0.2s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.backgroundColor = "var(--accent-light)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.backgroundColor = "var(--accent)";
            }}
          >
            Get Free Planner
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            display: "none",
            flexDirection: "column",
            gap: "5px",
          }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: "24px",
                height: "2px",
                backgroundColor: "#ffffff",
                borderRadius: "2px",
                transition: "all 0.3s",
                transformOrigin: "center",
                transform:
                  open && i === 0
                    ? "translateY(7px) rotate(45deg)"
                    : open && i === 1
                    ? "scaleX(0)"
                    : open && i === 2
                    ? "translateY(-7px) rotate(-45deg)"
                    : "none",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div
          style={{
            backgroundColor: "var(--primary-light)",
            padding: "16px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
          className="mobile-menu"
        >
          {[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "Learn", href: "/learn" },
            { label: "Products", href: "/products" },
            { label: "Membership", href: "/membership" },
          ].map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`mobile-nav-link${active ? " mobile-nav-link--active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#planner"
            onClick={() => setOpen(false)}
            style={{
              backgroundColor: "var(--accent)",
              color: "#ffffff",
              textDecoration: "none",
              fontSize: "15px",
              fontWeight: 600,
              padding: "14px 20px",
              borderRadius: "8px",
              marginTop: "12px",
              textAlign: "center",
              display: "block",
            }}
          >
            Get Free Planner
          </Link>
        </div>
      )}

      <style>{`
        .nav-link {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          padding: 8px 12px;
          border-radius: 6px;
          transition: color 0.2s, background-color 0.2s;
          background-color: transparent;
        }
        .nav-link:hover:not(.nav-link--active) {
          color: #ffffff;
          background-color: rgba(255, 255, 255, 0.1);
        }
        .nav-link--active {
          color: var(--accent-light);
          font-weight: 600;
        }
        .nav-link--active:hover {
          color: #fff4e0;
        }
        .mobile-nav-link {
          color: rgba(255, 255, 255, 0.9);
          text-decoration: none;
          font-size: 16px;
          font-weight: 500;
          padding: 12px 8px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          transition: color 0.2s;
        }
        .mobile-nav-link--active {
          color: var(--accent-light);
          font-weight: 600;
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
