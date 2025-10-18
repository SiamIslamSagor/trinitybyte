import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TrinityByte - Digital Agency | Custom Web Applications",
  description: "TrinityByte is a digital agency specializing in custom web applications built with the latest technologies. We craft digital experiences that drive business growth.",
  keywords: "digital agency, web development, custom web applications, React, Next.js, TypeScript, mobile apps, cloud solutions",
  authors: [{ name: "TrinityByte" }],
  openGraph: {
    title: "TrinityByte - Digital Agency",
    description: "Crafting digital experiences with the latest technologies",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SmoothScrollProvider>
          <Navbar />
          <main className="pt-16">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
