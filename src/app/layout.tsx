import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pixel Gild — Boutique Web Design & Integration Studio",
  description:
    "Premium web design and digital integration. Flat pricing. No surprises. We build websites that earn their keep.",
  openGraph: {
    title: "Pixel Gild — Boutique Web Design & Integration Studio",
    description:
      "Premium web design and digital integration. Flat pricing. No surprises.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-[#0A0A0A]">{children}</body>
    </html>
  );
}
