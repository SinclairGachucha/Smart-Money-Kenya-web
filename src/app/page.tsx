"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [ytCtaHover, setYtCtaHover] = useState(false);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again.");
    }
  }

  return (
    <>
      {/* ── HERO ── */}
      <section
        style={{
          backgroundColor: "var(--primary)",
          position: "relative",
          overflow: "hidden",
          padding: "80px 24px 96px",
        }}
      >
        {/* Background decoration */}
        <div style={{
          position: "absolute", top: "-80px", right: "-80px",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,147,58,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "-100px", left: "-60px",
          width: "400px", height: "400px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(42,80,64,0.5) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 2 }}>
          <div className="animate-fade-up" style={{
            display: "inline-block",
            backgroundColor: "rgba(201,147,58,0.2)",
            color: "var(--accent-light)",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "6px 16px",
            borderRadius: "100px",
            border: "1px solid rgba(201,147,58,0.3)",
            marginBottom: "24px",
          }}>
            Free for Kenyan viewers
          </div>

          <h1 className="animate-fade-up-delay-1" style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
            color: "#ffffff",
            lineHeight: 1.15,
            marginBottom: "20px",
          }}>
            Get the Free Kenya<br />
            <em style={{ color: "var(--accent-light)" }}>Budget Planner</em>
          </h1>

          <p className="animate-fade-up-delay-2" style={{
            color: "rgba(255,255,255,0.75)",
            fontSize: "clamp(1rem, 2vw, 1.15rem)",
            lineHeight: 1.7,
            marginBottom: "40px",
            maxWidth: "560px",
            margin: "0 auto 40px",
          }}>
            Track your income, expenses, savings, and debt with a simple planner built
            for Kenyan salaries, side hustles, and beginners who want to take control of their money.
          </p>

          {/* Email Form */}
          <div className="animate-fade-up-delay-3" id="planner">
            {status === "success" ? (
              <div style={{
                backgroundColor: "rgba(201,147,58,0.15)",
                border: "1px solid rgba(201,147,58,0.4)",
                borderRadius: "16px",
                padding: "28px 32px",
                color: "#ffffff",
              }}>
                <div style={{ fontSize: "28px", marginBottom: "12px" }}>🎉</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", marginBottom: "8px" }}>
                  Your free planner is on the way!
                </div>
                <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "14px" }}>
                  Check your email and start building better money habits today.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{
                display: "flex",
                gap: "12px",
                maxWidth: "500px",
                margin: "0 auto",
                flexWrap: "wrap",
                justifyContent: "center",
              }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  style={{
                    flex: "1 1 260px",
                    padding: "14px 20px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    backgroundColor: "rgba(255,255,255,0.1)",
                    color: "#ffffff",
                    fontSize: "15px",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "#ffffff",
                    border: "none",
                    padding: "14px 28px",
                    borderRadius: "10px",
                    fontSize: "15px",
                    fontWeight: 700,
                    cursor: status === "loading" ? "wait" : "pointer",
                    whiteSpace: "nowrap",
                    transition: "background-color 0.2s",
                    opacity: status === "loading" ? 0.8 : 1,
                  }}
                >
                  {status === "loading" ? "Sending..." : "Get Free Planner"}
                </button>
                {status === "error" && (
                  <p style={{ width: "100%", color: "#ff8080", fontSize: "13px", marginTop: "4px" }}>
                    {errorMsg}
                  </p>
                )}
              </form>
            )}
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px", marginTop: "14px" }}>
              Free instant access. No spam. Just practical money tools for Kenya.
            </p>
          </div>

          {/* YouTube CTA */}
          <div className="animate-fade-up-delay-4" style={{ marginTop: "40px" }}>
            <a
              href="https://www.youtube.com/@SmartMoneyKenya-c3m/videos"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setYtCtaHover(true)}
              onMouseLeave={() => setYtCtaHover(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 22px",
                borderRadius: "10px",
                border: "none",
                backgroundColor: "transparent",
                textDecoration: "none",
                fontSize: "15px",
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "54px",
                  height: "54px",
                  flexShrink: 0,
                  borderRadius: "50%",
                  backgroundColor: "transparent",
                }}
              >
                <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden>
                  <path
                    d="M8 5v14l11-7z"
                    fill="var(--accent-light)"
                  />
                </svg>
              </span>
              <span
                style={{
                  color: ytCtaHover ? "var(--accent-light)" : "#ffffff",
                  transition: "color 0.2s ease",
                }}
              >
                Watch Latest Video
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section style={{ backgroundColor: "var(--bg-card)", borderBottom: "1px solid var(--border)", padding: "20px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "13px", fontWeight: 500 }}>
            Trusted by viewers of Smart Money Kenya
          </p>
        </div>
      </section>

      {/* ── PLANNER PREVIEW ── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
          }} className="two-col">
            <div>
              <p style={{ color: "var(--accent)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
                About this planner
              </p>
              <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", marginBottom: "16px" }}>
                Kenya Budget Planner
              </h2>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "24px" }}>
                This planner was created to help you apply the money lessons taught on the Smart Money Kenya
                YouTube channel in a practical, simple, and consistent way.
              </p>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "32px" }}>
                A simple, visual way to see what's coming in, what's going out, and how your goals
                are progressing each month.
              </p>
              <Link href="/#planner" style={{
                display: "inline-block",
                backgroundColor: "var(--primary)",
                color: "#ffffff",
                textDecoration: "none",
                padding: "14px 28px",
                borderRadius: "10px",
                fontSize: "15px",
                fontWeight: 600,
              }}>
                Download Free Planner
              </Link>
            </div>

            {/* Feature cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {[
                { icon: "💰", title: "Monthly income & bills", desc: "See all your money in and out" },
                { icon: "🏦", title: "Savings & emergency fund", desc: "Build your cushion step by step" },
                { icon: "📉", title: "Debt payoff overview", desc: "Reduce what you owe with clarity" },
                { icon: "📈", title: "KES 1,000 investing path", desc: "Start small, grow consistently" },
              ].map((item) => (
                <div key={item.title} style={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "14px",
                  padding: "20px",
                  transition: "box-shadow 0.2s",
                }}>
                  <div style={{ fontSize: "24px", marginBottom: "10px" }}>{item.icon}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "15px", color: "var(--primary)", marginBottom: "6px" }}>
                    {item.title}
                  </div>
                  <p style={{ color: "var(--text-muted)", fontSize: "13px", lineHeight: 1.5 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT'S INSIDE ── */}
      <section style={{ backgroundColor: "var(--bg-card)", padding: "80px 24px", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p style={{ color: "var(--accent)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
              What you get
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", marginBottom: "12px" }}>
              What&apos;s Inside the Free Planner
            </h2>
            <p style={{ color: "var(--text-muted)", maxWidth: "500px", margin: "0 auto", lineHeight: 1.7 }}>
              Everything you need to start managing your money better, even on a low income.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
            {[
              {
                icon: "📊",
                title: "Monthly Budget Sheet",
                desc: "Plan how much comes in, where it goes, and what you can improve each month.",
              },
              {
                icon: "🎯",
                title: "Savings Tracker",
                desc: "Set savings goals and monitor your progress step by step.",
              },
              {
                icon: "🔓",
                title: "Debt Payoff Section",
                desc: "Track balances, due dates, and repayments so you can reduce debt with clarity.",
              },
              {
                icon: "🔍",
                title: "Simple Money Review",
                desc: "Review your monthly habits and spot the leaks slowing your financial growth.",
              },
            ].map((item) => (
              <div key={item.title} style={{
                padding: "28px",
                borderRadius: "16px",
                border: "1px solid var(--border)",
                backgroundColor: "var(--bg)",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: "4px",
                  background: "linear-gradient(90deg, var(--primary), var(--accent))",
                }} />
                <div style={{ fontSize: "28px", marginBottom: "14px" }}>{item.icon}</div>
                <h3 style={{ fontSize: "1.1rem", marginBottom: "10px" }}>{item.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY SMART MONEY KENYA ── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p style={{ color: "var(--accent)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
              Why us
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}>
              Why Smart Money Kenya
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "28px" }}>
            {[
              {
                icon: "🇰🇪",
                title: "Built for Kenyan realities",
                desc: "The tools and lessons are designed with Kenyan salaries, side hustles, and daily financial challenges in mind.",
              },
              {
                icon: "✨",
                title: "Simple enough for beginners",
                desc: "No complicated jargon. Just practical steps you can start using immediately.",
              },
              {
                icon: "📹",
                title: "Based on real channel lessons",
                desc: "Everything here expands on the ideas shared in the YouTube videos so viewers can go deeper and take action.",
              },
            ].map((item) => (
              <div key={item.title} style={{
                padding: "32px",
                borderRadius: "18px",
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border)",
                textAlign: "center",
              }}>
                <div style={{
                  width: "64px", height: "64px", borderRadius: "16px",
                  backgroundColor: "#f0f5f2",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "28px", margin: "0 auto 20px",
                }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: "1.15rem", marginBottom: "10px" }}>{item.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FREE TOOLS ── */}
      <section style={{ backgroundColor: "#f0f5f2", padding: "80px 24px", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p style={{ color: "var(--accent)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
              Free downloads
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}>Free Money Tools</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "12px", maxWidth: "480px", margin: "12px auto 0", lineHeight: 1.7 }}>
              Start with these free resources to build better money habits.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
            {[
              { icon: "📋", title: "Kenya Budget Planner", desc: "Track income, expenses, savings, and debt in one place.", href: "/resources/starter-budget-template" },
              { icon: "💰", title: "Savings Tracker", desc: "Stay motivated as you work toward your savings goals.", href: "/resources/savings-tracker" },
              { icon: "📉", title: "Debt Payoff Sheet", desc: "Organize your repayment plan and reduce financial stress.", href: "/resources/debt-check-worksheet" },
              { icon: "📈", title: "KES 1,000 Investing Guide", desc: "A beginner-friendly guide for starting small and learning consistently.", href: "/resources/kes-1000-investing-path" },
            ].map((item) => (
              <div key={item.title} style={{
                backgroundColor: "#ffffff",
                borderRadius: "16px",
                padding: "24px",
                border: "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
              }}>
                <div style={{ fontSize: "28px", marginBottom: "12px" }}>{item.icon}</div>
                <h3 style={{ fontSize: "1rem", marginBottom: "8px" }}>{item.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "13px", lineHeight: 1.6, flex: 1, marginBottom: "20px" }}>{item.desc}</p>
                <Link href={item.href} style={{
                  display: "block",
                  textAlign: "center",
                  backgroundColor: "var(--primary)",
                  color: "#ffffff",
                  textDecoration: "none",
                  padding: "10px 16px",
                  borderRadius: "8px",
                  fontSize: "13px",
                  fontWeight: 600,
                }}>
                  Download Tool
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEARN ── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
          }} className="two-col">
            <div>
              <p style={{ color: "var(--accent)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
                Knowledge hub
              </p>
              <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", marginBottom: "16px" }}>
                Learn More From the Channel
              </h2>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "32px" }}>
                Go beyond the videos with practical lessons and simple guides.
              </p>
              <Link href="/learn" style={{
                display: "inline-block",
                backgroundColor: "var(--primary)",
                color: "#ffffff",
                textDecoration: "none",
                padding: "14px 28px",
                borderRadius: "10px",
                fontSize: "15px",
                fontWeight: 600,
                marginBottom: "16px",
              }}>
                Explore Learning Hub
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                "Budgeting in Kenya",
                "Saving on a Low Income",
                "How SACCOs Work",
                "Money Market Funds Explained",
                "Treasury Bills & Bonds",
                "Building Wealth on a Salary",
              ].map((topic) => (
                <div key={topic} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "14px 16px",
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "10px",
                }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "var(--accent)", flexShrink: 0 }} />
                  <span style={{ fontSize: "14px", fontWeight: 500 }}>{topic}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section style={{ backgroundColor: "var(--bg-card)", padding: "80px 24px", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p style={{ color: "var(--accent)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
              Go deeper
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", marginBottom: "12px" }}>Premium Money Tools</h2>
            <p style={{ color: "var(--text-muted)", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>
              Ready to go deeper? Get practical toolkits designed to help you build stronger financial systems.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "40px" }}>
            {[
              { title: "Smart Budget Toolkit", price: "KES 499", desc: "More advanced budgeting templates, savings systems, and planning sheets.", highlight: false },
              { title: "Kenya Investing Starter Pack", price: "KES 999", desc: "A beginner-focused investing pack covering MMFs, SACCOs, Treasury Bills, and simple investing systems.", highlight: true },
              { title: "Wealth Builder System", price: "KES 1,999", desc: "A complete personal finance toolkit for people serious about saving, investing, and building long-term wealth.", highlight: false },
            ].map((item) => (
              <div key={item.title} style={{
                borderRadius: "18px",
                border: item.highlight ? "2px solid var(--accent)" : "1px solid var(--border)",
                padding: "32px",
                backgroundColor: item.highlight ? "#fef8f0" : "var(--bg)",
                position: "relative",
              }}>
                {item.highlight && (
                  <div style={{
                    position: "absolute",
                    top: "-12px", left: "50%", transform: "translateX(-50%)",
                    backgroundColor: "var(--accent)",
                    color: "#ffffff",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    padding: "4px 16px",
                    borderRadius: "100px",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}>
                    Most Popular
                  </div>
                )}
                <h3 style={{ fontSize: "1.2rem", marginBottom: "8px" }}>{item.title}</h3>
                <div style={{ fontSize: "1.8rem", fontFamily: "var(--font-display)", color: "var(--accent)", marginBottom: "12px" }}>{item.price}</div>
                <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.65, marginBottom: "24px" }}>{item.desc}</p>
                <Link href="/products" style={{
                  display: "block",
                  textAlign: "center",
                  backgroundColor: item.highlight ? "var(--accent)" : "var(--primary)",
                  color: "#ffffff",
                  textDecoration: "none",
                  padding: "12px 20px",
                  borderRadius: "10px",
                  fontSize: "14px",
                  fontWeight: 600,
                }}>
                  View Details
                </Link>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <Link href="/products" style={{ color: "var(--primary)", textDecoration: "none", fontSize: "14px", fontWeight: 600 }}>
              View all products →
            </Link>
          </div>
        </div>
      </section>

      {/* ── MEMBERSHIP ── */}
      <section style={{ backgroundColor: "var(--primary)", padding: "80px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: "-60px", right: "-60px",
          width: "400px", height: "400px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,147,58,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
          }} className="two-col">
            <div>
              <p style={{ color: "var(--accent-light)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
                Community
              </p>
              <h2 style={{ color: "#ffffff", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", marginBottom: "16px" }}>
                Join Smart Money Club
              </h2>
              <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.75, marginBottom: "28px" }}>
                For viewers who want deeper financial guidance, premium resources, and a more structured path to building wealth.
              </p>
              <Link href="/membership" style={{
                display: "inline-block",
                backgroundColor: "var(--accent)",
                color: "#ffffff",
                textDecoration: "none",
                padding: "14px 28px",
                borderRadius: "10px",
                fontSize: "15px",
                fontWeight: 600,
              }}>
                Join Membership
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                "Members-only finance lessons",
                "Premium budgeting tools",
                "Monthly wealth planning templates",
                "Investment tracking sheets",
                "Early access to channel resources",
              ].map((item) => (
                <div key={item} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "14px",
                }}>
                  <span style={{
                    width: "22px", height: "22px", borderRadius: "50%",
                    backgroundColor: "rgba(201,147,58,0.25)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                    fontSize: "12px",
                  }}>✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: "580px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", marginBottom: "16px" }}>
            Start Managing Your Money Better Today
          </h2>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "32px" }}>
            Download the free Kenya Budget Planner and begin tracking your money with clarity and confidence.
          </p>
          <Link href="/#planner" style={{
            display: "inline-block",
            backgroundColor: "var(--primary)",
            color: "#ffffff",
            textDecoration: "none",
            padding: "16px 36px",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: 700,
            marginBottom: "16px",
          }}>
            Get Free Planner
          </Link>
          <p style={{ color: "var(--text-light)", fontSize: "13px" }}>Simple. Practical. Built for Kenya.</p>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .two-col { grid-template-columns: 1fr !important; gap: 36px !important; }
        }
      `}</style>
    </>
  );
}
