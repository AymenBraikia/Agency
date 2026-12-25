import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL("https://corlane.store"),
  title: "Corlane | Websites and online stores that help you sell",
  description: "Corlane designs and builds online stores and business websites. See a free demo with your own products.",
  openGraph: { type: "website", url: "/", siteName: "Corlane" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
