import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products – Smart Money Kenya",
  description: "Premium personal finance toolkits for Kenyans. Budget templates, investing guides, and wealth building systems from Smart Money Kenya.",
};

const products = [
  {
    title: "Smart Budget Toolkit",
    price: "KES 499",
    desc: "More advanced budgeting templates, savings systems, and planning sheets to take your money management to the next level.",
    features: [
      "Advanced monthly budget spreadsheet",
      "Annual financial planning template",
      "Savings system worksheet",
      "Bill tracker and calendar",
      "Income growth tracker",
    ],
    gumroadLink: "#", // Replace with your Gumroad link
    highlight: false,
    tag: "Best for beginners",
  },
  {
    title: "Kenya Investing Starter Pack",
    price: "KES 999",
    desc: "A beginner-focused investing pack covering MMFs, SACCOs, Treasury Bills, and simple investing systems for Kenyans.",
    features: [
      "Complete guide to MMFs in Kenya",
      "SACCO selection checklist",
      "Treasury Bills & Bonds step-by-step guide",
      "Investment tracker spreadsheet",
      "Risk assessment worksheet",
      "KES 1,000 to KES 10,000 investing roadmap",
    ],
    gumroadLink: "#", // Replace with your Gumroad link
    highlight: true,
    tag: "Most popular",
  },
  {
    title: "Wealth Builder System",
    price: "KES 1,999",
    desc: "A complete personal finance toolkit for people serious about saving, investing, and building long-term wealth in Kenya.",
    features: [
      "Everything in both packs above",
      "Long-term wealth planning template",
      "Net worth tracker",
      "Retirement planning calculator",
      "Real estate vs investing comparison guide",
      "Side hustle income tracker",
      "Priority access to new resources",
    ],
    gumroadLink: "#", // Replace with your Gumroad link
    highlight: false,
    tag: "Complete system",
  },
];

export default function ProductsPage() {
  return (
    <>
      {/* Header */}
      <section style={{
        backgroundColor: "var(--primary)",
        padding: "64px 24px 72px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", bottom: "-80px", right: "-80px",
          width: "400px", height: "400px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,147,58,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <p style={{ color: "var(--accent-light)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            Premium tools
          </p>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#ffffff", marginBottom: "16px" }}>
            Money Toolkits for Kenya
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.05rem", maxWidth: "560px", lineHeight: 1.7 }}>
            Go beyond the free resources. These toolkits give you structured systems to manage, save, and grow your money consistently.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{
          maxWidth: "1100px", margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "28px",
          alignItems: "start",
        }}>
          {products.map((product) => (
            <div key={product.title} style={{
              borderRadius: "20px",
              border: product.highlight ? "2px solid var(--accent)" : "1px solid var(--border)",
              padding: "36px 28px",
              backgroundColor: product.highlight ? "#fef8f0" : "var(--bg-card)",
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}>
              {/* Tag */}
              <div style={{
                position: "absolute",
                top: "-13px", left: "28px",
                backgroundColor: product.highlight ? "var(--accent)" : "var(--primary)",
                color: "#ffffff",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                padding: "4px 16px",
                borderRadius: "100px",
                textTransform: "uppercase",
              }}>
                {product.tag}
              </div>

              <h2 style={{ fontSize: "1.35rem", color: "var(--primary)", marginBottom: "8px", marginTop: "8px" }}>
                {product.title}
              </h2>
              <div style={{
                fontFamily: "var(--font-display)",
                fontSize: "2.2rem",
                color: "var(--accent)",
                marginBottom: "12px",
              }}>
                {product.price}
              </div>
              <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.7, marginBottom: "24px" }}>
                {product.desc}
              </p>

              {/* Features */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px", flex: 1 }}>
                {product.features.map((feat) => (
                  <div key={feat} style={{
                    display: "flex", gap: "10px",
                    fontSize: "14px", color: "var(--text)",
                    alignItems: "flex-start",
                  }}>
                    <span style={{
                      color: "var(--accent)",
                      fontWeight: 700,
                      flexShrink: 0,
                      marginTop: "1px",
                    }}>✓</span>
                    {feat}
                  </div>
                ))}
              </div>

              {/* Payment note */}
              <p style={{
                fontSize: "12px",
                color: "var(--text-muted)",
                marginBottom: "14px",
                backgroundColor: "rgba(201,147,58,0.1)",
                padding: "8px 12px",
                borderRadius: "8px",
                textAlign: "center",
              }}>
                💳 M-Pesa & card payments available
              </p>

              <a
                href={product.gumroadLink}
                style={{
                  display: "block",
                  textAlign: "center",
                  backgroundColor: product.highlight ? "var(--accent)" : "var(--primary)",
                  color: "#ffffff",
                  textDecoration: "none",
                  padding: "14px 20px",
                  borderRadius: "10px",
                  fontSize: "15px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Buy Now — {product.price}
              </a>
            </div>
          ))}
        </div>

        {/* Setup notice */}
        <div style={{
          maxWidth: "700px",
          margin: "48px auto 0",
          backgroundColor: "#fffbf2",
          border: "1px solid #e8d5b0",
          borderRadius: "14px",
          padding: "24px 28px",
          textAlign: "center",
        }}>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.7 }}>
            🔒 Secure checkout via <strong>Gumroad</strong>. You'll receive instant download access after payment.
            For M-Pesa issues or questions, <Link href="/contact" style={{ color: "var(--primary)", fontWeight: 600 }}>contact us</Link>.
          </p>
        </div>

        {/* Free option reminder */}
        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "12px" }}>
            Not ready to purchase yet?
          </p>
          <Link href="/resources" style={{
            display: "inline-block",
            border: "2px solid var(--primary)",
            color: "var(--primary)",
            textDecoration: "none",
            padding: "12px 28px",
            borderRadius: "10px",
            fontSize: "14px",
            fontWeight: 600,
          }}>
            Get the free resources instead
          </Link>
        </div>
      </section>
    </>
  );
}
