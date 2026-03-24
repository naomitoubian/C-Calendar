import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit, Inter, Manrope, Spline_Sans, Bodoni_Moda } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const splineSans = Spline_Sans({ variable: "--font-spline", subsets: ["latin"] });
const bodoniModa = Bodoni_Moda({ variable: "--font-bodoni", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "C-Cal | Cognitive Scheduler",
  description: "Refined focus and natural flow.",
};

import BottomNav from "@/components/BottomNav";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${inter.variable} ${manrope.variable} ${splineSans.variable} ${bodoniModa.variable} antialiased min-h-screen bg-[var(--background)] flex flex-col`}
      >
        <div className="flex-1 w-full max-w-md mx-auto relative bg-white min-h-screen shadow-2xl overflow-hidden">
          {children}
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
