import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LaunchKit — Build Faster, Ship Sooner",
  description:
    "High-converting SaaS startup landing page with gradient hero, feature showcase, social proof logos, customer testimonials, 3-tier pricing, and waitlist email capture.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} font-[var(--font-geist)] antialiased`}>
        {children}
      </body>
    </html>
  );
}
