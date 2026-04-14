import Link from "next/link";
import type { Metadata } from "next";

const resourceData: Record<string, {
  badge: string;
  icon: string;
  title: string;
  desc: string;
  longDesc: string;
  whatsInside: string[];
  whoIsItFor: string[];
  comingSoon?: boolean;
}> = {
  "starter-budget-template": {
    badge: "Free Download",
    icon: "📋",
    title: "Starter Budget Template",
    desc: "A simple Kenya-friendly budget sheet for salary earners and side hustlers.",
    longDesc:
      "The Starter Budget Template is the foundation of good money management. Built specifically for Kenyans, it accounts for common income sources like salary, side hustle income, and M-Pesa transfers, while helping you track all your regular expenses including rent, food, transport, and bills.",
    whatsInside: [
      "Monthly income tracker (salary, business, side hustle)",
      "Fixed expenses section (rent, utilities, transport)",
      "Variable expenses tracker (food, entertainment, clothing)",
      "Net savings calculator",
      "Month-over-month comparison column",
    ],
    whoIsItFor: [
      "Salary earners who want to see where their money goes",
      "Side hustlers tracking multiple income sources",
      "Anyone starting their budgeting journey",
      "People wanting to save more but not sure how to start",
    ],
  },
  "investing-basics-in-kenya": {
    badge: "Guide",
    icon: "📚",
    title: "Investing Basics in Kenya",
    desc: "Learn MMFs, SACCOs, Treasury Bills, Treasury Bonds, stocks, and pensions.",
    longDesc:
      "This beginner-friendly guide breaks down all the main investing options available to Kenyans. Whether you have KES 1,000 or KES 100,000, this guide explains where you can put your money to work — in plain language, no complicated finance jargon.",
    whatsInside: [
      "What is a Money Market Fund (MMF) and how to open one",
      "How SACCOs work and how to join one",
      "Treasury Bills and Bonds explained step by step",
      "NSE stocks — how to get started",
      "Pension and retirement planning basics",
      "Comparison table of all options by risk, return, and minimum amount",
    ],
    whoIsItFor: [
      "Complete beginners with no investing experience",
      "Salary earners who want to grow their savings",
      "People who've heard about investing but don't know where to start",
      "Anyone who wants to understand Kenyan investment options",
    ],
  },
  "kes-1000-investing-path": {
    badge: "Mini Lesson",
    icon: "🌱",
    title: "KES 1,000 Investing Path",
    desc: "A beginner roadmap for starting small and building consistency.",
    longDesc:
      "You don't need a lot of money to start investing. This mini lesson shows you exactly what to do with KES 1,000, step by step, and how to build from there. It's about starting, building the habit, and growing over time.",
    whatsInside: [
      "Why starting small is better than waiting",
      "Best places to invest KES 1,000 in Kenya today",
      "A 6-month roadmap from KES 1,000 to a consistent investing habit",
      "How to automate your investing with M-Pesa",
      "Common mistakes beginners make (and how to avoid them)",
    ],
    whoIsItFor: [
      "People who think they need a lot of money before investing",
      "Young earners and students",
      "Anyone who wants to start but keeps postponing",
      "Viewers of the Smart Money Kenya channel ready to take action",
    ],
  },
  "debt-check-worksheet": {
    badge: "Tool",
    icon: "📉",
    title: "Debt Check Worksheet",
    desc: "Track loans, interest, repayment dates, and debt reduction progress.",
    longDesc:
      "Debt can feel overwhelming when you don't have a clear picture of it. This worksheet brings all your debt into one place so you can see exactly what you owe, to whom, at what interest rate, and when it's due — so you can make a real plan to get out of it.",
    whatsInside: [
      "Full debt inventory table (lender, amount, interest rate, due date)",
      "Monthly repayment tracker",
      "Total interest cost calculator",
      "Debt payoff priority guide (avalanche vs snowball method)",
      "Progress bar section to celebrate milestones",
    ],
    whoIsItFor: [
      "People with multiple loans (bank, SACCO, mobile loans)",
      "Anyone feeling overwhelmed by debt",
      "People who want to pay off debt faster",
      "Anyone who doesn't know their total debt amount",
    ],
  },
  "savings-tracker": {
    badge: "Free Download",
    icon: "💰",
    title: "Savings Tracker",
    desc: "Stay motivated as you work toward your savings goals, step by step.",
    longDesc:
      "Saving is easier when you can see your progress. This tracker helps you set savings goals, break them down into monthly targets, and stay motivated by watching your totals grow each month.",
    whatsInside: [
      "Goal-setting worksheet (what you're saving for, by when)",
      "Monthly savings log",
      "Visual progress tracker",
      "Emergency fund section",
      "Multi-goal tracker for up to 4 goals at once",
    ],
    whoIsItFor: [
      "People saving for a specific goal (holiday, education, house)",
      "Anyone building an emergency fund",
      "People who save but don't track how much or how fast",
      "Anyone who wants to stay motivated on their savings journey",
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = resourceData[slug];
  if (!resource) return { title: "Resource Not Found – Smart Money Kenya" };
  return {
    title: `${resource.title} – Smart Money Kenya`,
    description: resource.desc,
  };
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = resourceData[slug];

  if (!resource) {
    return (
      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <h1 style={{ marginBottom: "16px" }}>Resource Not Found</h1>
        <Link href="/resources" style={{ color: "var(--primary)", fontWeight: 600 }}>← Back to Resources</Link>
      </section>
    );
  }

  return (
    <>
      {/* Header */}
      <section style={{
        backgroundColor: "var(--primary)",
        padding: "64px 24px 72px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <Link href="/resources" style={{
            color: "rgba(255,255,255,0.6)",
            textDecoration: "none",
            fontSize: "14px",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: "24px",
          }}>
            ← Back to Resources
          </Link>
          <div style={{
            display: "inline-block",
            backgroundColor: "rgba(201,147,58,0.2)",
            color: "var(--accent-light)",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            padding: "4px 14px",
            borderRadius: "100px",
            border: "1px solid rgba(201,147,58,0.3)",
            marginBottom: "16px",
          }}>
            {resource.badge}
          </div>
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#ffffff",
            marginBottom: "16px",
          }}>
            {resource.icon} {resource.title}
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.1rem", lineHeight: 1.7 }}>
            {resource.desc}
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "32px",
            marginBottom: "48px",
          }} className="detail-grid">
            {/* About */}
            <div style={{
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "28px",
            }}>
              <h2 style={{ fontSize: "1.25rem", marginBottom: "14px" }}>About this resource</h2>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.75, fontSize: "15px" }}>{resource.longDesc}</p>
            </div>

            {/* Who is it for */}
            <div style={{
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "28px",
            }}>
              <h2 style={{ fontSize: "1.25rem", marginBottom: "14px" }}>Who is this for?</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {resource.whoIsItFor.map((item) => (
                  <div key={item} style={{ display: "flex", gap: "10px", fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.5 }}>
                    <span style={{ color: "var(--accent)", fontWeight: 700, flexShrink: 0 }}>✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What's inside */}
          <div style={{
            backgroundColor: "#f0f5f2",
            border: "1px solid #c8ddd3",
            borderRadius: "16px",
            padding: "32px",
            marginBottom: "40px",
          }}>
            <h2 style={{ fontSize: "1.3rem", marginBottom: "20px", color: "var(--primary)" }}>What&apos;s inside</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {resource.whatsInside.map((item, i) => (
                <div key={i} style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "14px",
                  padding: "12px 16px",
                  backgroundColor: "#ffffff",
                  borderRadius: "10px",
                  border: "1px solid #c8ddd3",
                }}>
                  <span style={{
                    width: "24px", height: "24px",
                    backgroundColor: "var(--primary)",
                    color: "#ffffff",
                    borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", fontWeight: 700, flexShrink: 0,
                  }}>
                    {i + 1}
                  </span>
                  <span style={{ fontSize: "14px", color: "var(--text)", lineHeight: 1.55 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div style={{
            backgroundColor: "var(--primary)",
            borderRadius: "18px",
            padding: "40px",
            textAlign: "center",
          }}>
            <h2 style={{ color: "#ffffff", fontSize: "1.5rem", marginBottom: "10px" }}>
              Get this resource free
            </h2>
            <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "24px", fontSize: "14px" }}>
              Enter your email and get instant access — plus the full Kenya Budget Planner.
            </p>
            <Link href="/#planner" style={{
              display: "inline-block",
              backgroundColor: "var(--accent)",
              color: "#ffffff",
              textDecoration: "none",
              padding: "14px 32px",
              borderRadius: "10px",
              fontSize: "15px",
              fontWeight: 700,
            }}>
              Get Free Access
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 640px) {
          .detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
