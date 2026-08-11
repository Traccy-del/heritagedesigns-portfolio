import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { ClientEffects } from "@/components/effects/ClientEffects";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo";
import {
  getOrganizationSchema,
  getPersonSchema,
  getWebSiteSchema,
} from "@/lib/schema";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = createMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} h-full`}>
      <head>
        <JsonLd
          data={[
            getOrganizationSchema(),
            getPersonSchema(),
            getWebSiteSchema(),
          ]}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased grain-overlay">
        <AnimatedBackground />
        <Header />
        <main className="flex-1">
          <ClientEffects>{children}</ClientEffects>
        </main>
        <Footer />
      </body>
    </html>
  );
}
