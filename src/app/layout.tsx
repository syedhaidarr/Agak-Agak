import type { Metadata, Viewport } from "next";
import { Spectral, DM_Sans } from "next/font/google";
import "./globals.css";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Agak-Agak",
  description: "Mum's recipe, in Mum's words. Agak-Agak keeps her agak-agak instead of guessing it.",
};

export const viewport: Viewport = {
  themeColor: "#FAF6EC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ms" className={`${spectral.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
