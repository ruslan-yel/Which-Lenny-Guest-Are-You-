import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Which Lenny Guest Are You?",
  description:
    "8 questions. One brutal diagnosis. Find your Lenny's Podcast personality match.",
  openGraph: {
    title: "Which Lenny Guest Are You?",
    description:
      "8 questions. One brutal diagnosis. 300 hours of podcast wisdom reduced to your PM archetype.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Which Lenny Guest Are You?",
    description: "Take the quiz and find out.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}
