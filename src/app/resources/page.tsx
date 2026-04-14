import type { Metadata } from "next";
import ResourceCards from "./ResourceCards";

export const metadata: Metadata = {
  title: "Free Resources – Smart Money Kenya",
  description: "Free and premium personal finance tools for Kenyans. Download budget planners, savings trackers, debt worksheets, and investing guides.",
};

const resources = [
  {
    slug: "starter-budget-template",
    badge: "Free download",
    badgeColor: "#1c3a2b",
    icon: "📋",
    title: "Starter Budget Template",
    desc: "A simple Kenya-friendly budget sheet for salary earners and side hustlers.",
  },
  {
    slug: "investing-basics-in-kenya",
    badge: "Guide",
    badgeColor: "#2a5040",
    icon: "📚",
    title: "Investing Basics in Kenya",
    desc: "Learn MMFs, SACCOs, Treasury Bills, Treasury Bonds, stocks, and pensions.",
  },
  {
    slug: "kes-1000-investing-path",
    badge: "Mini lesson",
    badgeColor: "#c9923a",
    icon: "🌱",
    title: "KES 1,000 Investing Path",
    desc: "A beginner roadmap for starting small and building consistency.",
  },
  {
    slug: "debt-check-worksheet",
    badge: "Tool",
    badgeColor: "#6b6b5e",
    icon: "📉",
    title: "Debt Check Worksheet",
    desc: "Track loans, interest, repayment dates, and debt reduction progress.",
  },
  {
    slug: "savings-tracker",
    badge: "Free download",
    badgeColor: "#1c3a2b",
    icon: "💰",
    title: "Savings Tracker",
    desc: "Stay motivated as you work toward your savings goals, step by step.",
  },
];

export default function ResourcesPage() {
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
            Resources
          </p>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#ffffff", marginBottom: "16px" }}>
            Free &amp; premium tools
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.05rem", maxWidth: "540px", lineHeight: 1.7 }}>
            Send your viewers here from your YouTube description to download planners, read guides,
            and discover deeper step-by-step lessons.
          </p>
        </div>
      </section>

      {/* Resources List */}
      <section style={{ padding: "64px 24px" }}>
        <ResourceCards resources={resources} />

        <div style={{
          maxWidth: "900px", margin: "40px auto 0",
          backgroundColor: "#fef8f0",
          border: "1px solid #e8d5b0",
          borderRadius: "12px",
          padding: "18px 24px",
          fontSize: "14px",
          color: "var(--text-muted)",
        }}>
          💡 <strong>Tip:</strong> Mention this page in your videos as{" "}
          <em>"link in description — Smart Money Kenya tools"</em> so viewers always know where to come for downloads.
        </div>
      </section>
    </>
  );
}
