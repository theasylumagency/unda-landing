import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://unda.ai"),
  title: "unda.ai — Chaos, made operational",
  description:
    "Custom AI operators that turn your business knowledge, rules and tools into work that gets done.",
  openGraph: {
    title: "unda.ai — Chaos, made operational",
    description:
      "See how a custom AI operator understands a case, uses existing systems and completes the work.",
    type: "website",
    locale: "en_US",
    siteName: "unda.ai",
    images: [
      {
        url: "/og.png",
        width: 1733,
        height: 909,
        alt: "unda.ai — Chaos, made operational.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "unda.ai — Chaos, made operational",
    description:
      "See how a custom AI operator understands a case, uses existing systems and completes the work.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
