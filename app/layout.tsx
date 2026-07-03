import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const siteUrl = "https://www.shagufta-shahroz.com";
const description =
  "Shagufta Shahroz \u2014 SDE2 (Associate) at Goldman Sachs. Backend engineer building resilient, high-performance systems for fintech and global finance.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} \u2014 Backend Engineer`,
    template: `%s \u2014 ${profile.name}`,
  },
  description,
  keywords: [
    "Shagufta Shahroz",
    "backend engineer",
    "software developer",
    "distributed systems",
    "Java",
    "Spring Boot",
    "Goldman Sachs",
    "fintech",
  ],
  authors: [{ name: profile.name }],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${profile.name} \u2014 Backend Engineer`,
    description,
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} \u2014 Backend Engineer`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#faf9f7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${sourceSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
