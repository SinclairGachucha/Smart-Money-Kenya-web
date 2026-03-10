export type Resource = {
  title: string;
  type: string;
  desc: string;
  slug: string;
};

export type Plan = {
  name: string;
  price: string;
  features: string[];
  cta: string;
  slug: string;
};

export type PremiumProduct = {
  title: string;
  price: string;
};

export const resources: Resource[] = [
  {
    title: "Starter Budget Template",
    type: "Free download",
    desc: "A simple Kenya-friendly budget sheet for salary earners and side hustlers.",
    slug: "starter-budget-template",
  },
  {
    title: "Investing Basics in Kenya",
    type: "Guide",
    desc: "Learn MMFs, SACCOs, Treasury Bills, Treasury Bonds, stocks, and pensions.",
    slug: "investing-basics-in-kenya",
  },
  {
    title: "KES 1,000 Investing Path",
    type: "Mini lesson",
    desc: "A beginner roadmap for starting small and building consistency.",
    slug: "kes-1000-investing-path",
  },
  {
    title: "Debt Check Worksheet",
    type: "Tool",
    desc: "Track loans, interest, repayment dates, and debt reduction progress.",
    slug: "debt-check-worksheet",
  },
];

export const plans: Plan[] = [
  {
    name: "Free",
    price: "KES 0",
    features: ["Weekly articles", "Channel updates", "Free worksheets", "Email reminders"],
    cta: "Start Free",
    slug: "free",
  },
  {
    name: "Premium",
    price: "KES 499/mo",
    features: ["Full resource library", "Budget calculators", "Investment trackers", "Members-only lessons"],
    cta: "Join Premium",
    slug: "premium",
  },
  {
    name: "Coaching Pack",
    price: "KES 2,999",
    features: ["Goal planner", "Savings roadmap", "Portfolio starter kit", "Priority support"],
    cta: "Get Pack",
    slug: "coaching-pack",
  },
];

export const incomeStreams: string[] = [
  "Premium membership",
  "Downloadable templates and trackers",
  "Affiliate links to relevant finance tools",
  "Sponsored resource pages",
  "Email newsletter offers",
];

export const freeTools: string[] = [
  "Kenya Budget Planner",
  "Savings Tracker",
  "Debt Payoff Sheet",
  "KES 1,000 Investing Guide",
];

export const learningSections: string[] = [
  "Budgeting in Kenya",
  "Saving on a Low Income",
  "How SACCOs Work",
  "Money Market Funds Explained",
  "Treasury Bills & Bonds",
  "Building Wealth on a Salary",
];

export const premiumProducts: PremiumProduct[] = [
  {
    title: "Smart Budget Toolkit",
    price: "KES 499",
  },
  {
    title: "Kenya Investing Starter Pack",
    price: "KES 999",
  },
  {
    title: "Wealth Builder System",
    price: "KES 1,999",
  },
];

export const membershipBenefits: string[] = [
  "Members‑only finance lessons",
  "Premium budgeting tools",
  "Monthly wealth planning templates",
  "Investment tracking sheets",
  "Early access to channel resources",
];


