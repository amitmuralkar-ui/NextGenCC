import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hidden Opportunities | Real-Time Support Empathy Console",
  description: "Transform customer support calls into micro-moments of trust and customer delight using real-time edge telemetry and inline PII-masked semantic classifiers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background-base text-text-primary flex flex-col font-body">
        {children}
      </body>
    </html>
  );
}
