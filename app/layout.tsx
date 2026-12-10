import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Belle Vie Esthetics | Refined Skin Care in Natick, MA",
  description:
    "Personalized Brazilian esthetics in Natick, MA. Facials, lymphatic drainage, IPL hair removal and body care by Andreia Miranda and Christiane Bertelli. Complimentary consultations.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Belle Vie Esthetics | Refined Skin Care in Natick, MA",
    description:
      "Personalized Brazilian esthetics in Natick, MA. Facials, lymphatic drainage, IPL hair removal and body care. Complimentary consultations.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f6f3ee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
