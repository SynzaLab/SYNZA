import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "SYNZA Protocol | Private Intelligence. Profitable Trades.",
  description: "Decentralized AI network for MEV protection and trading signals on Solana.",
};

import { Header } from "@/components/header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="bg-black text-white min-h-screen selection:bg-cyan-500/30">
        <Header />
        <main className="pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}
