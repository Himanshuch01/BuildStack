import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Buildstack — Professional Web Design & Development Packages",
  description:
    "Launch your business online with Buildstack. Professional, conversion-ready websites with hosting, support, and growth tools included. Starting at ₹16,000.",
  keywords: [
    "web design",
    "web development",
    "website builder",
    "small business website",
    "professional website",
    "Buildstack",
  ],
  openGraph: {
    title: "Buildstack — Professional Web Design & Development Packages",
    description:
      "Launch your business online with Buildstack. Professional websites starting at ₹16,000.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
