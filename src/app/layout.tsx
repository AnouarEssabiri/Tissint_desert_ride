import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Cairo } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["700", "800"],
  style: ["italic"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "600", "700", "800"],
});

const socialImage = siteConfig.siteUrl
  ? new URL("/images/riding-sunset.webp", siteConfig.siteUrl).toString()
  : undefined;

export const metadata: Metadata = {
  metadataBase: siteConfig.siteUrl ? new URL(siteConfig.siteUrl) : undefined,
  title: {
    default: "Tissint Desert Ride | Quad Biking & Sandboarding in Morocco",
    template: "%s | Tissint Desert Ride",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    title: "Tissint Desert Ride | Quad Biking & Sandboarding in Morocco",
    description: siteConfig.description,
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    images: socialImage
      ? [{ url: socialImage, alt: "Quad riders heading toward the setting sun" }]
      : undefined,
  },
  twitter: {
    card: socialImage ? "summary_large_image" : "summary",
    title: "Tissint Desert Ride | Quad Biking & Sandboarding in Morocco",
    description: siteConfig.description,
    images: socialImage ? [socialImage] : undefined,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowCondensed.variable} ${cairo.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
