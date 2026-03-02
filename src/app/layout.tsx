import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import WhatsAppButton from "@/components/shared/whatsapp-button";
import StickyCTABar from "@/components/shared/sticky-cta-bar";
import { OrganizationJsonLd } from "@/components/seo/json-ld";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Millionaire Doctors | Medspa Marketing Agency in India",
    template: "%s | Millionaire Doctors",
  },
  description:
    "India's leading growth agency for Medspas and aesthetic clinics. AI-powered ads, video content, lead management, and sales training to 3X your clinic revenue.",
  keywords: [
    "medspa marketing",
    "aesthetic clinic marketing",
    "medspa growth agency India",
    "medical spa advertising",
    "clinic lead generation",
    "medspa ads",
    "aesthetic clinic growth",
  ],
  authors: [{ name: "Millionaire Doctors" }],
  openGraph: {
    title: "Millionaire Doctors | Medspa Growth Agency",
    description:
      "We help Medspas and aesthetic clinics in India 3X their revenue with AI-powered ads, video content, lead management, and sales training.",
    url: "https://millionairedoctors.in",
    siteName: "Millionaire Doctors",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Millionaire Doctors | Medspa Growth Agency",
    description:
      "AI-powered marketing for aesthetic clinics in India",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <OrganizationJsonLd />
        <Header />
        <main className="pt-16 md:pt-20 pb-16 lg:pb-0">{children}</main>
        <Footer />
        <WhatsAppButton />
        <StickyCTABar />
      </body>
    </html>
  );
}
