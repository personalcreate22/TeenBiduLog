import type { Metadata } from "next";
import { Orbitron, Rajdhani, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  variable: "--font-rajdhani",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Porsche",
    default: "Porsche — Driven by Dreams",
  },
  description:
    "Explore the world of Porsche. From the iconic 911 GT3 RS to the electrifying Taycan — precision engineering, timeless design.",
  keywords: ["Porsche", "911", "GT3 RS", "Taycan", "sports car", "luxury", "motorsport"],
  openGraph: {
    title: "Porsche — Driven by Dreams",
    description: "German precision. Motorsport heritage. Zero compromise.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${rajdhani.variable} ${inter.variable}`}
    >
      <body className="bg-[#0B0D10] text-white antialiased noise">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
