import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
// TODO: Replace Inter with actual Satoshi woff2 files via next/font/local
// Satoshi is not available on Google Fonts. Download from fontshare.com and use next/font/local.
import { Inter } from "next/font/google";
import MetaPixel from "@/components/MetaPixel";
import AttributionProvider from "@/components/AttributionProvider";
import "./globals.css";

const satoshiPlaceholder = Inter({
  variable: "--font-satoshi",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SAFA",
  description: "SAFA AI kurs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      className={`${GeistSans.variable} ${GeistMono.variable} ${satoshiPlaceholder.variable}`}
    >
      <body className="bg-[#0A0A0A] text-white antialiased">
        <MetaPixel />
        <AttributionProvider>{children}</AttributionProvider>
      </body>
    </html>
  );
}
