import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy – Smart Money Kenya",
  description: "Privacy policy for Smart Money Kenya. Learn how we collect, use, and protect your information.",
};

export default function PrivacyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      content: `We collect information you voluntarily provide to us, primarily your email address when you sign up to receive the free Kenya Budget Planner or join our mailing list. We may also collect basic analytics data such as page views and general location (country/region) to understand how our website is being used. We do not collect sensitive personal information such as financial account details, national ID numbers, or payment information through this website.`,
    },
    {
      title: "2. How We Use Your Information",
      content: `We use your email address to send you the free resource you requested, occasional money tips and educational content related to personal finance in Kenya, and updates about new tools, guides, or products from Smart Money Kenya. We will never sell, rent, or share your email address with third parties for marketing purposes. You can unsubscribe from our emails at any time using the unsubscribe link at the bottom of any email.`,
    },
    {
      title: "3. Email Marketing",
      content: `We use ConvertKit (Kit) to manage our email list. When you submit your email address on this site, it is stored securely in ConvertKit's systems. ConvertKit is a reputable email service provider and handles your data in accordance with GDPR and global privacy standards. You can review their privacy policy at kit.com/privacy.`,
    },
    {
      title: "4. Cookies and Analytics",
      content: `Our website may use cookies and basic analytics tools to understand how visitors interact with our content. This helps us improve the website and create better resources for our audience. Analytics data is aggregated and anonymous — we cannot identify you from analytics data. You can disable cookies in your browser settings if you prefer.`,
    },
    {
      title: "5. Third-Party Links",
      content: `Our website contains links to external sites including YouTube, Gumroad, and ConvertKit. We are not responsible for the privacy practices of these external websites. We encourage you to review their privacy policies before providing any personal information to them.`,
    },
    {
      title: "6. Data Security",
      content: `We take reasonable steps to protect your personal information from unauthorized access, use, or disclosure. However, no method of data transmission over the internet is 100% secure. While we strive to protect your information, we cannot guarantee its absolute security.`,
    },
    {
      title: "7. Your Rights",
      content: `You have the right to access the personal information we hold about you, request that we correct or delete your personal information, unsubscribe from our mailing list at any time, and opt out of analytics tracking. To exercise any of these rights, please contact us at hello@smartmoneykenya.com.`,
    },
    {
      title: "8. Children's Privacy",
      content: `Our website is not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us and we will delete it promptly.`,
    },
    {
      title: "9. Changes to This Policy",
      content: `We may update this Privacy Policy from time to time. When we do, we will update the "last updated" date at the top of this page. We encourage you to review this policy periodically.`,
    },
    {
      title: "10. Contact Us",
      content: `If you have any questions about this Privacy Policy, please contact us at hello@smartmoneykenya.com.`,
    },
  ];

  return (
    <>
      <section style={{ backgroundColor: "var(--primary)", padding: "64px 24px 72px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#ffffff", marginBottom: "12px" }}>
            Privacy Policy
          </h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "14px" }}>
            Last updated: January 2026
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{
            backgroundColor: "#f0f5f2",
            border: "1px solid #c8ddd3",
            borderRadius: "12px",
            padding: "20px 24px",
            marginBottom: "40px",
            fontSize: "14px",
            color: "var(--text-muted)",
            lineHeight: 1.7,
          }}>
            Smart Money Kenya (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.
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
