"use client";

import Link from "next/link";

export type ResourceItem = {
  slug: string;
  badge: string;
  badgeColor: string;
  icon: string;
  title: string;
  desc: string;
};

export default function ResourceCards({ resources }: { resources: ResourceItem[] }) {
  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      {resources.map((r) => (
        <div
          key={r.slug}
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
            padding: "28px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            transition: "box-shadow 0.2s, border-color 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow =
              "0 4px 24px rgba(28,58,43,0.08)";
            (e.currentTarget as HTMLElement).style.borderColor = "var(--border-dark)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow = "none";
            (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", gap: "20px", flex: 1 }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "12px",
                backgroundColor: "#f0f5f2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                flexShrink: 0,
              }}
            >
              {r.icon}
            </div>
            <div>
              <div
                style={{
                  display: "inline-block",
                  backgroundColor: r.badgeColor,
                  color: "#ffffff",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "3px 10px",
                  borderRadius: "100px",
                  marginBottom: "8px",
                }}
              >
                {r.badge}
              </div>
              <h2 style={{ fontSize: "1.15rem", color: "var(--primary)", marginBottom: "6px" }}>
                {r.title}
              </h2>
              <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.6 }}>
                {r.desc}
              </p>
            </div>
          </div>
          <Link
            href={`/resources/${r.slug}`}
            style={{
              flexShrink: 0,
              backgroundColor: "var(--primary)",
              color: "#ffffff",
              textDecoration: "none",
              padding: "10px 22px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            View details
          </Link>
        </div>
      ))}
    </div>
  );
}
