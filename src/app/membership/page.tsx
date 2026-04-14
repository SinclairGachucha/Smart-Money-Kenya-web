"use client";

import { useState } from "react";
import Link from "next/link";

export default function MembershipPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleNotify(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <section style={{
        backgroundColor: "var(--primary)",
        padding: "64px 24px 72px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-80px", right: "-80px",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,147,58,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 2 }}>
          <div style={{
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
            Coming Soon
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "#ffffff", marginBottom: "16px" }}>
            Smart Money Club
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", lineHeight: 1.75, maxWidth: "560px", margin: "0 auto" }}>
            A community for viewers who want more than videos — a guided, structured path to building real financial stability in Kenya.
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {/* What members get */}
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", marginBottom: "12px" }}>What&apos;s coming for members</h2>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.7, maxWidth: "480px", margin: "0 auto" }}>
              The Smart Money Club is being built to give you a structured, supported path to financial freedom.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px", marginBottom: "64px" }}>
            {[
              { icon: "🎓", title: "Members-only lessons", desc: "Deeper finance lessons that go beyond the YouTube videos." },
              { icon: "🛠️", title: "Premium budgeting tools", desc: "Advanced templates and tracking systems for serious wealth builders." },
              { icon: "📅", title: "Monthly wealth templates", desc: "A new planning template every month to keep you on track." },
              { icon: "📊", title: "Investment tracking sheets", desc: "Track your MMF, SACCO, and T-Bill investments in one place." },
              { icon: "⚡", title: "Early access", desc: "Get new resources before they're released to the public." },
              { icon: "👥", title: "Community support", desc: "Connect with other Kenyans on the same financial journey." },
            ].map((item) => (
              <div key={item.title} style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "14px",
                padding: "24px",
                textAlign: "center",
              }}>
                <div style={{ fontSize: "28px", marginBottom: "12px" }}>{item.icon}</div>
                <h3 style={{ fontSize: "1rem", marginBottom: "8px" }}>{item.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "13px", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Waitlist */}
          <div style={{
            backgroundColor: "var(--primary)",
            borderRadius: "20px",
            padding: "48px 40px",
            textAlign: "center",
          }}>
            <h2 style={{ color: "#ffffff", fontSize: "1.8rem", marginBottom: "10px" }}>
              Join the waitlist
            </h2>
            <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "32px", lineHeight: 1.7, maxWidth: "420px", margin: "0 auto 32px" }}>
              Be the first to know when Smart Money Club launches. Waitlist members get early access and a founding member discount.
            </p>
            {status === "success" ? (
              <div style={{
                backgroundColor: "rgba(201,147,58,0.15)",
                border: "1px solid rgba(201,147,58,0.4)",
                borderRadius: "12px",
                padding: "20px 24px",
                color: "#ffffff",
                maxWidth: "440px",
                margin: "0 auto",
              }}>
                <div style={{ fontSize: "24px", marginBottom: "8px" }}>✅</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem" }}>You&apos;re on the list!</div>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", marginTop: "6px" }}>We&apos;ll email you the moment Smart Money Club launches.</p>
              </div>
            ) : (
              <form onSubmit={handleNotify} style={{
                display: "flex",
                gap: "12px",
                maxWidth: "440px",
                margin: "0 auto",
                flexWrap: "wrap",
                justifyContent: "center",
              }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  style={{
                    flex: "1 1 220px",
                    padding: "14px 18px",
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
                    padding: "14px 24px",
                    borderRadius: "10px",
                    fontSize: "15px",
                    fontWeight: 700,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  {status === "loading" ? "Saving..." : "Notify Me"}
                </button>
                {status === "error" && (
                  <p style={{ width: "100%", color: "#ff8080", fontSize: "13px" }}>Something went wrong. Please try again.</p>
                )}
              </form>
            )}
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "12px" }}>While you wait, start with the free resources:</p>
            <Link href="/resources" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "none", fontSize: "14px" }}>
              Browse free tools →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
