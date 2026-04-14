import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Smart Money Kenya – Free Kenya Budget Planner",
  description:
    "Practical personal finance tools, lessons, and resources for Kenyans. Download the free Kenya Budget Planner and start building better money habits today.",
  keywords: "Kenya budget planner, personal finance Kenya, saving money Kenya, investing Kenya, SACCO, MMF",
  openGraph: {
    title: "Smart Money Kenya",
    description: "Free budget planner and personal finance tools built for Kenyans.",
    url: "https://smart-money-kenya.vercel.app",
    siteName: "Smart Money Kenya",
    locale: "en_KE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerifDisplay.variable}`}
    >
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
