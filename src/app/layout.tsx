import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import OverHeader from "@/components/deber/OverHeader";
import Navigation from "@/components/deber/Navigation";
import Footer from "@/components/deber/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Deber Ventilation - Professionelle ventilationsløsninger siden 1976",
  description: "Deber Ventilation leverer innovative ventilationsløsninger til både bolig og industri. Med over 45 års erfaring sikrer vi optimalt indeklima og energieffektivitet.",
  keywords: ["ventilation", "boligventilation", "industriventilation", "energioptimering", "ventilationsanlæg", "affugtning", "befugtning", "Fredericia"],
  authors: [{ name: "Deber Ventilation ApS" }],
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Deber Ventilation - Professionelle ventilationsløsninger",
    description: "Innovative ventilationsløsninger til både bolig og industri siden 1976",
    url: "https://www.deberventilation.dk",
    siteName: "Deber Ventilation",
    type: "website",
    locale: "da_DK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deber Ventilation - Professionelle ventilationsløsninger",
    description: "Innovative ventilationsløsninger til både bolig og industri siden 1976",
  },
  other: {
    "dc.creator": "Deber Ventilation ApS",
    "dc.subject": "Ventilation, HVAC, Indoor Climate, Energy Optimization",
    "dc.language": "da",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <div className="min-h-screen flex flex-col">
          <OverHeader />
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
