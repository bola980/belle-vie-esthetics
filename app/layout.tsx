import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Belle Vie Esthetics | Facials, Lymphatic Drainage & IPL in Natick, MA",
  description:
    "Personalized Brazilian esthetics care in Natick, MA by Andreia Miranda and Christiane Bertelli. Signature facials, HydroFacial, dermaplaning, lymphatic drainage, IPL hair removal, and body contouring. BBB A Rated, 5.0 stars with 112 reviews. Complimentary consultations. Call or text (508) 330-1303.",
  openGraph: {
    title: "Belle Vie Esthetics | Skin Care, the Parisian Way in Natick, MA",
    description:
      "Personalized Brazilian esthetics care in Natick, MA. Facials, lymphatic drainage, IPL, and body care. BBB A Rated, 5.0 stars, 112 reviews. Free consultations.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAF7F1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-ivory text-ink font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
