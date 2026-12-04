import type { Metadata } from "next";
import { DM_Sans, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import "./editorial.css";
import { SITE } from "@/lib/constants";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://annurai-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${SITE.name} — ${SITE.role}`,
  description: SITE.tagline,
  keywords: [
    SITE.name,
    "AI Developer",
    "AI Engineer",
    "LLM Apps",
    "RAG",
    "AI Agents",
    "MCP",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.tagline,
    url: siteUrl,
    siteName: `${SITE.name} Portfolio`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.tagline,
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
      className={`${dmSans.variable} ${bricolage.variable}`}
    >
      <body>
        {children}
      </body>
    </html>
  );
}
