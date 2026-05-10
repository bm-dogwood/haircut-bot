import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO_PAGES } from "@/lib/seo";
// Import Leaflet CSS in your root layout
import "leaflet/dist/leaflet.css";
import "@/app/leaflet-overrides.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: SEO_PAGES.home.title,
  description: SEO_PAGES.home.description,
  keywords: SEO_PAGES.home.keywords.join(", "),
  metadataBase: new URL("https://haircut.bot"),
  openGraph: {
    type: "website",
    siteName: "Haircut.Bot",
    title: SEO_PAGES.home.title,
    description: SEO_PAGES.home.description,
    url: "https://haircut.bot",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_PAGES.home.title,
    description: SEO_PAGES.home.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://haircut.bot",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pt-24">
        {" "}
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
