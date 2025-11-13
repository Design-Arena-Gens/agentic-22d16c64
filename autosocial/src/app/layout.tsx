import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AutoSocial Creator | AI Funnel Audit Launch Pack",
  description:
    "Ready-to-run social content automation payload for GrowthPulse AI covering idea, design spec, captions, hashtags, scheduling, and analytics.",
  openGraph: {
    title: "AutoSocial Creator | AI Funnel Audit Launch Pack",
    description:
      "One-click content package for GrowthPulse AI: idea blueprint, poster spec, platform playbooks, schedule, and tracking tags.",
    url: "https://agentic-22d16c64.vercel.app",
    siteName: "AutoSocial Creator",
    images: [],
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoSocial Creator | AI Funnel Audit Launch Pack",
    description:
      "Idea, poster instructions, captions, hashtags, schedule, and analytics tags bundled for social automation.",
    site: "@growthpulseai",
    images: [],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
