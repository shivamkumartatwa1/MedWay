import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CurrencyProvider } from "@/components/currency-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppContact } from "@/components/whatsapp-contact";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MedWay | You Coordinate. They Treat.",
    template: "%s | MedWay",
  },
  description:
    "Non-clinical coordination for people exploring treatment options in India. Clinical decisions remain with qualified doctors.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <CurrencyProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <WhatsAppContact />
        </CurrencyProvider>
      </body>
    </html>
  );
}
