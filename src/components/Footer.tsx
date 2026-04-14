import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--primary)",
        color: "rgba(255,255,255,0.8)",
        padding: "60px 24px 32px",
        marginTop: "80px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Top section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: "48px",
            paddingBottom: "48px",
            borderBottom: "1px solid rgba(255,255,255,0.12)",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "20px",
                color: "#ffffff",
                marginBottom: "4px",
              }}
            >
              SMART MONEY KENYA
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--accent-light)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "16px",
              }}
            >
              Building wealth together
            </div>
            <p style={{ fontSize: "14px", lineHeight: 1.7, maxWidth: "320px", color: "rgba(255,255,255,0.65)" }}>
              Practical personal finance tools, lessons, and resources for Kenya and East Africa.
            </p>
            <a
              href="https://www.youtube.com/@SmartMoneyKenya-c3m/videos"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "20px",
                backgroundColor: "#ff0000",
                color: "#ffffff",
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 600,
                padding: "10px 16px",
                borderRadius: "6px",
                transition: "opacity 0.2s",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-2.75 12.31 12.31 0 0 0-7.63 1.96 12.35 12.35 0 0 0-4.48 5.56 12.4 12.4 0 0 0 .3 7.98 12.33 12.33 0 0 0 5.56 6.18 12.25 12.25 0 0 0 7.98.3 12.35 12.35 0 0 0 6.18-5.56 12.4 12.4 0 0 0 .3-7.98 4.88 4.88 0 0 1-4.44-5.69zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>
              </svg>
              Watch on YouTube
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: "#ffffff", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "20px", fontFamily: "var(--font-body)", fontWeight: 600 }}>
              Quick Links
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { label: "Home", href: "/" },
                { label: "Resources", href: "/resources" },
                { label: "Learn", href: "/learn" },
                { label: "Products", href: "/products" },
                { label: "Membership", href: "/membership" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{ color: "rgba(255,255,255,0.65)", textDecoration: "none", fontSize: "14px", transition: "color 0.2s" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ color: "#ffffff", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "20px", fontFamily: "var(--font-body)", fontWeight: 600 }}>
              Legal
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Use", href: "/terms" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{ color: "rgba(255,255,255,0.65)", textDecoration: "none", fontSize: "14px", transition: "color 0.2s" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "28px",
            fontSize: "13px",
            color: "rgba(255,255,255,0.4)",
          }}
          className="footer-bottom"
        >
          <span>© {new Date().getFullYear()} Smart Money Kenya. All rights reserved.</span>
          <span>Made with ❤️ for Kenya</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .footer-bottom { flex-direction: column !important; gap: 8px !important; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
