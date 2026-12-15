import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/providers";
import "@/styles/globals.css";
import "@/styles/animations.css";
import "./globals.css";
import { Hanken_Grotesk } from "next/font/google";
import { SITE_URL } from "@/lib/site";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Kard: one card, every connection", template: "%s · Kard" },
  description: "Your digital identity card for everywhere.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Kard: one card, every connection",
    description: "Share your identity instantly with a single link or QR code.",
    type: "website",
    siteName: "Kard",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kard",
    description: "Share your identity instantly.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={sans.variable}>
      <body className="bg-white text-black antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
