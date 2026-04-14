import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Hub – Smart Money Kenya",
  description: "Simple, practical personal finance lessons for Kenyans. Learn budgeting, saving, investing, SACCOs, MMFs, Treasury Bills and more.",
};

const topics = [
  {
    category: "Budgeting",
    color: "#1c3a2b",
    lessons: [
      { title: "Budgeting in Kenya", desc: "Learn how to create and stick to a budget that works for a Kenyan lifestyle." },
      { title: "The 50/30/20 Rule for Kenya", desc: "Adapting the popular budgeting rule to Kenyan salaries and expenses." },
      { title: "Zero-Based Budgeting Explained", desc: "Give every shilling a job and eliminate wasteful spending." },
    ],
  },
  {
    category: "Saving",
    color: "#2a5040",
    lessons: [
      { title: "Saving on a Low Income", desc: "Practical strategies to save even when your salary feels like it's never enough." },
      { title: "Building an Emergency Fund", desc: "Why you need one, how much to save, and where to keep it in Kenya." },
      { title: "Saving with M-Pesa and Banks", desc: "Comparing M-Shwari, KCB M-Pesa, and regular bank savings accounts." },
    ],
  },
  {
    category: "Investing",
    color: "#c9923a",
    lessons: [
      { title: "How SACCOs Work", desc: "What a SACCO is, how to join one, and how to use it to build wealth." },
      { title: "Money Market Funds Explained", desc: "One of the safest and most accessible investments for Kenyans." },
      { title: "Treasury Bills & Bonds", desc: "How to invest directly with the Kenyan government and earn interest." },
      { title: "Building Wealth on a Salary", desc: "A step-by-step approach to growing wealth from a fixed income." },
    ],
  },
  {
    category: "Debt",
    color: "#4a3520",
    lessons: [
      { title: "Getting Out of Mobile Loan Debt", desc: "Practical steps to clear M-Shwari, Fuliza, and other mobile loans." },
      { title: "Good Debt vs Bad Debt", desc: "Not all debt is equal. Learn which types help you build and which ones hurt." },
    ],
  },
];

export default function LearnPage() {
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
          position: "absolute", top: "-60px", right: "-60px",
          width: "400px", height: "400px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,147,58,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <p style={{ color: "var(--accent-light)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            Learning Hub
          </p>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#ffffff", marginBottom: "16px" }}>
            Learn Smart Money Basics
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.05rem", maxWidth: "560px", lineHeight: 1.7 }}>
            Simple, practical personal finance lessons designed for Kenyans. No jargon,
            no fluff — just actionable knowledge you can start using today.
          </p>
        </div>
      </section>

      {/* Topics */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
          {topics.map((topic) => (
            <div key={topic.category}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "28px",
              }}>
                <div style={{
                  width: "12px", height: "12px", borderRadius: "50%",
                  backgroundColor: topic.color,
                }} />
                <h2 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.6rem",
                  color: "var(--primary)",
                }}>
                  {topic.category}
                </h2>
              </div>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "20px",
              }}>
                {topic.lessons.map((lesson) => (
                  <div key={lesson.title} style={{
                    backgroundColor: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "14px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    transition: "box-shadow 0.2s",
                    cursor: "default",
                    position: "relative",
                    overflow: "hidden",
                  }}>
                    <div style={{
                      position: "absolute", top: 0, left: 0, right: 0, height: "3px",
                      backgroundColor: topic.color,
                    }} />
                    <h3 style={{ fontSize: "1rem", color: "var(--primary)", lineHeight: 1.4 }}>{lesson.title}</h3>
                    <p style={{ color: "var(--text-muted)", fontSize: "13px", lineHeight: 1.65 }}>{lesson.desc}</p>
                    <div style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      marginTop: "auto",
                      paddingTop: "8px",
                      color: topic.color,
                      fontSize: "12px",
                      fontWeight: 600,
                    }}>
                      <span style={{
                        backgroundColor: `${topic.color}18`,
                        padding: "3px 10px",
                        borderRadius: "100px",
                        border: `1px solid ${topic.color}30`,
                      }}>
                        Coming soon
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        backgroundColor: "#f0f5f2",
        borderTop: "1px solid var(--border)",
        padding: "64px 24px",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: "560px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.8rem", marginBottom: "12px" }}>Learn from the YouTube channel</h2>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "28px" }}>
            Watch free video lessons on budgeting, saving, investing, and building wealth in Kenya.
          </p>
          <a
            href="https://www.youtube.com/@SmartMoneyKenya-c3m/videos"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "#ff0000",
              color: "#ffffff",
              textDecoration: "none",
              padding: "14px 28px",
              borderRadius: "10px",
              fontSize: "15px",
              fontWeight: 700,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Watch on YouTube
          </a>
          <div style={{ marginTop: "24px" }}>
            <Link href="/#planner" style={{
              color: "var(--primary)",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 600,
            }}>
              Get the free budget planner →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
