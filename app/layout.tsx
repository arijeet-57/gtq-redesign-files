import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "GTQ Defence Systems — Build to Protect | Mbotics MR + Robotics",
  description:
    "GTQ Defence Systems builds Mbotics — MR + robotics humanoid platforms that safeguard soldiers and workers in hostile and hazardous environments. Indigenous defence tech from India.",
  authors: [{ name: "GTQ Defence Systems Pvt. Ltd." }],
  metadataBase: new URL("https://gtqdefencesystems.com"),
  alternates: { canonical: "https://gtqdefencesystems.com/" },
  openGraph: {
    type: "website",
    title: "GTQ Defence Systems — Build to Protect | Mbotics MR + Robotics",
    description:
      "MR + robotics humanoid platforms that safeguard soldiers and workers in hostile environments. Indigenous defence tech from India.",
    url: "https://gtqdefencesystems.com/",
    siteName: "GTQ Defence Systems",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
