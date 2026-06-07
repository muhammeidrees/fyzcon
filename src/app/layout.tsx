import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "FYZCON | Premium Financial Consulting & Advisory",
  description: "Big-4 level tax, compliance, accounting, and Virtual CFO services for businesses and independents.",
  openGraph: {
    title: "FYZCON | Premium Financial Consulting & Advisory",
    description: "Financial, Compliance, Accounting, and Business Growth consultancy.",
    url: "https://fyzcon.com",
    siteName: "FYZCON",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth light">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground`}>
        <Navbar />
        <main className="min-h-screen pt-[88px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
