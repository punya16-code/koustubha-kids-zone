
import type { Metadata } from "next";
import { Lilita_One, Montserrat } from "next/font/google";
import "./globals.css";

const lilita = Lilita_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-koustubha",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-kids-zone",
});

export const metadata: Metadata = {
  title: "Koustubha Kids Zone",
  description:
    "Nurturing Kids to Learn and Grow since 1998.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${lilita.variable} ${montserrat.variable}`}>
        {children}
      </body>
    </html>
  );
}
