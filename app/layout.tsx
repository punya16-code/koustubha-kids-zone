
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Koustubha Kids Zone & Yoga Kendra | Bengaluru",
  description:
    "Discover Koustubha Kids Zone, a non-profit educational resource centre established in 1998, offering Montessori-based learning and holistic development in Vijayanagar, Bengaluru.",
  keywords: [
    "Koustubha Kids Zone",
    "Preschool in Vijayanagar",
    "Montessori School Bengaluru",
    "Kindergarten Bengaluru",
    "Koustubha Yoga Kendra",
  ],
  openGraph: {
    title: "Koustubha Kids Zone & Yoga Kendra",
    description:
      "A place where curiosity is encouraged, creativity is nurtured and every child's journey matters.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
