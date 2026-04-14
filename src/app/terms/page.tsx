import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use – Smart Money Kenya",
  description: "Terms of use for Smart Money Kenya website and resources.",
};

export default function TermsPage() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: `By accessing and using the Smart Money Kenya website (smart-money-kenya.vercel.app), you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our website.`,
    },
    {
      title: "2. Educational Purpose Only",
      content: `All content on Smart Money Kenya — including blog posts, guides, videos, templates, and downloadable resources — is provided for educational and informational purposes only. It does not constitute professional financial advice, investment advice, or legal advice. Smart Money Kenya is not a licensed financial advisor. Before making any financial decisions, you should consult a qualified financial professional. We are not responsible for any financial decisions you make based on content from this website or YouTube channel.`,
    },
    {
      title: "3. Free Resources",
      content: `Free resources provided on this website, including the Kenya Budget Planner and other downloadable templates, are made available for your personal, non-commercial use only. You may not redistribute, sell, or claim ownership of these materials. These resources are provided "as is" without any warranty of accuracy or fitness for a particular purpose.`,
    },
    {
      title: "4. Paid Products",
      content: `Paid products purchased through Smart Money Kenya are for personal use only and are non-refundable once downloaded, except in cases where the product is materially different from what was described. All sales are processed through Gumroad. By purchasing a product, you also agree to Gumroad's terms of service. If you experience issues with a purchase, contact us at hello@smartmoneykenya.com within 7 days.`,
    },
    {
      title: "5. Intellectual Property",
      content: `All content on this website, including text, graphics, logos, templates, and downloadable files, is the intellectual property of Smart Money Kenya unless otherwise stated. You may not copy, reproduce, distribute, or create derivative works from our content without our prior written permission. Sharing links to this website and its resources is encouraged.`,
    },
    {
      title: "6. User Conduct",
      content: `When using this website or engaging with our community, you agree not to use the website for any unlawful purpose, attempt to gain unauthorized access to any part of the website, post or transmit harmful, offensive, or misleading content, or impersonate Smart Money Kenya or any of its representatives.`,
    },
    {
      title: "7. Accuracy of Information",
      content: `We make every effort to ensure the accuracy of information on this website. However, financial regulations, rates, and conditions in Kenya change over time. We do not guarantee that all information is current or accurate. Always verify important financial information with official sources such as the Central Bank of Kenya, Capital Markets Authority, or a licensed financial professional.`,
    },
    {
      title: "8. Limitation of Liability",
      content: `Smart Money Kenya shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website, the resources provided, or any financial decisions made based on our content. You use this website and its resources entirely at your own risk.`,
    },
    {
      title: "9. External Links",
      content: `Our website contains links to external websites, including YouTube, Gumroad, and ConvertKit. We are not responsible for the content, accuracy, or practices of these external websites. These links are provided for your convenience only.`,
    },
    {
      title: "10. Changes to Terms",
      content: `We reserve the right to update these Terms of Use at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website after any changes constitutes acceptance of the new terms.`,
    },
    {
      title: "11. Governing Law",
      content: `These Terms of Use are governed by the laws of Kenya. Any disputes arising from the use of this website shall be subject to the jurisdiction of Kenyan courts.`,
    },
    {
      title: "12. Contact",
      content: `For any questions about these Terms of Use, please contact us at hello@smartmoneykenya.com.`,
    },
  ];

  return (
    <>
      <section style={{ backgroundColor: "var(--primary)", padding: "64px 24px 72px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#ffffff", marginBottom: "12px" }}>
            Terms of Use
          </h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "14px" }}>
            Last updated: January 2026
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{
            backgroundColor: "#fffbf2",
            border: "1px solid #e8d5b0",
            borderRadius: "12px",
            padding: "20px 24px",
            marginBottom: "40px",
            fontSize: "14px",
            color: "var(--text-muted)",
            lineHeight: 1.7,
          }}>
            ⚠️ <strong>Important:</strong> Smart Money Kenya provides educational content only. Nothing on this website constitutes professional financial advice. Please consult a qualified financial advisor before making investment decisions.
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {sections.map((section) => (
              <div key={section.title} style={{
                paddingBottom: "32px",
                borderBottom: "1px solid var(--border)",
              }}>
                <h2 style={{ fontSize: "1.1rem", marginBottom: "12px", color: "var(--primary)" }}>{section.title}</h2>
                <p style={{ color: "var(--text-muted)", lineHeight: 1.8, fontSize: "15px" }}>{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
