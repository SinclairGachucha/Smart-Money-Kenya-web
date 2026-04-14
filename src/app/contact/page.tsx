import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact – Smart Money Kenya",
  description: "Get in touch with Smart Money Kenya. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <>
      <section style={{
        backgroundColor: "var(--primary)",
        padding: "64px 24px 72px",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <p style={{ color: "var(--accent-light)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            Get in touch
          </p>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#ffffff", marginBottom: "16px" }}>
            Contact Us
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.05rem", maxWidth: "480px", lineHeight: 1.7 }}>
            Have a question, feedback, or a collaboration idea? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
          }} className="contact-grid">

            {/* Contact Options */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                {
                  icon: "📺",
                  title: "YouTube Channel",
                  desc: "Watch videos, leave comments, and ask questions directly under any video.",
                  link: "https://www.youtube.com/@SmartMoneyKenya-c3m/videos",
                  linkLabel: "Visit Channel",
                },
                {
                  icon: "✉️",
                  title: "Email Us",
                  desc: "For product questions, partnership inquiries, or general feedback.",
                  link: "mailto:hello@smartmoneykenya.com",
                  linkLabel: "hello@smartmoneykenya.com",
                },
                {
                  icon: "📥",
                  title: "Free Resources",
                  desc: "Looking for the free planner or tools? Head to the resources page.",
                  link: "/resources",
                  linkLabel: "Browse Resources",
                },
              ].map((item) => (
                <div key={item.title} style={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "16px",
                  padding: "24px",
                }}>
                  <div style={{ fontSize: "28px", marginBottom: "12px" }}>{item.icon}</div>
                  <h3 style={{ fontSize: "1.05rem", marginBottom: "8px" }}>{item.title}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.65, marginBottom: "14px" }}>{item.desc}</p>
                  <a
                    href={item.link}
                    style={{
                      color: "var(--primary)",
                      textDecoration: "none",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    {item.linkLabel} →
                  </a>
                </div>
              ))}
            </div>

            {/* FAQ */}
            <div>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "24px" }}>Frequently Asked Questions</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  {
                    q: "Is the budget planner really free?",
                    a: "Yes, 100% free. Just enter your email and it's sent to you immediately.",
                  },
                  {
                    q: "What format is the planner in?",
                    a: "The planner is delivered as a Google Sheets template so you can use it on any device.",
                  },
                  {
                    q: "I paid for a product but didn't receive it. What do I do?",
                    a: "Check your spam folder first. If it's not there, email us and we'll sort it out within 24 hours.",
                  },
                  {
                    q: "Can I suggest a topic for the channel?",
                    a: "Absolutely! Leave a comment on any YouTube video or email us your suggestion.",
                  },
                  {
                    q: "When is Smart Money Club launching?",
                    a: "We're building it now. Join the waitlist on the Membership page to get notified first.",
                  },
                ].map((item) => (
                  <div key={item.q} style={{
                    backgroundColor: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "18px 20px",
                  }}>
                    <div style={{ fontWeight: 600, fontSize: "14px", color: "var(--primary)", marginBottom: "6px" }}>{item.q}</div>
                    <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.65 }}>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
