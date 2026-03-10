import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Smart Money Kenya – Free Kenya Budget Planner",
  description:
    "Get the free Kenya Budget Planner and practical money tools built for Kenyan salaries, side hustles, and beginners who want to manage money with confidence.",
  openGraph: {
    title: "Smart Money Kenya – Free Kenya Budget Planner",
    description:
      "Track your income, expenses, savings, and debt with a simple planner designed for Kenya.",
    url: "https://smartmoneykenya.com",
    siteName: "Smart Money Kenya",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-linear-to-b from-green-950 via-green-900 to-emerald-950 text-white antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
