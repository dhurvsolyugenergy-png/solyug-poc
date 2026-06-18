import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Solyug Energy | Immersive Smart Solar Solutions",
  description: "Experience the power of tomorrow. Solyug delivers premium solar systems, commercial solar installations, and advanced battery storage for modern estates, industries, and homes.",
  keywords: "solar energy, premium solar panels, solar system, clean energy, smart solar, Solyug Energy, EV charging stations, battery storage solutions",
  authors: [{ name: "Solyug Energy" }],
  openGraph: {
    title: "Solyug Energy | Premium Immersive Solar Solutions",
    description: "Unlock the power of the sun. Premium installations and immersive solar solutions for residential, commercial, and industrial landscapes.",
    url: "https://solyug.com",
    siteName: "Solyug Energy",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Solyug Energy - Premium Solar Systems",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solyug Energy | Immersive Solar Solutions",
    description: "Unlock the power of the sun. Premium smart solar integrations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} lenis-smooth`} suppressHydrationWarning>
      <body className="antialiased bg-[#050505] text-white">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
