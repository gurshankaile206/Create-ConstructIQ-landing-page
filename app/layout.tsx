import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { ThemeScript } from "@/components/theme-script";

const heading = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ConstructIQ | AI Voice Agents for Construction Companies",
  description:
    "AI voice agents that answer calls, qualify jobs, schedule estimates, and automate follow-up for construction companies.",
  keywords: [
    "AI voice agents",
    "construction leads",
    "contractor call answering",
    "AI receptionist",
    "estimate scheduling",
  ],
  openGraph: {
    title: "ConstructIQ | Never Miss Another Construction Lead",
    description:
      "AI voice agents that answer calls, qualify jobs, and book estimates for contractors 24/7.",
    url: "https://constructiq.ai",
    siteName: "ConstructIQ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ConstructIQ | AI Voice Agents for Contractors",
    description:
      "Turn missed calls into booked jobs with AI voice agents built for construction companies.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${heading.variable} ${body.variable}`}>
        <ThemeScript />
        {children}
      </body>
    </html>
  );
}
