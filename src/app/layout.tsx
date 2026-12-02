import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Intro } from "@/components/layout/Intro";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { SITE } from "@/lib/constants";
import { siteUrl } from "@/lib/utils";
import "./globals.css";

// Max two weights per family; self-hosted by next/font.
const geist = Geist({ subsets: ["latin"], weight: ["300", "400", "600"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${SITE.name} — Labels, Barcodes & Packaging in Bengaluru`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ["barcode labels in Bengaluru", "thermal paper roll Bengaluru", "TTR ribbon Bengaluru", "box manufacturing Bengaluru", "barcode printer Bengaluru", SITE.name],
  openGraph: { type: "website", siteName: SITE.name, locale: "en_IN" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0B0E14", colorScheme: "light" };

/** LocalBusiness JSON-LD. Phone/street are added automatically once set in constants. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  url: siteUrl,
  description: SITE.description,
  ...(SITE.phoneIntl ? { telephone: SITE.phoneIntl } : {}),
  ...(SITE.email ? { email: SITE.email } : {}),
  address: {
    "@type": "PostalAddress",
    ...(SITE.street ? { streetAddress: SITE.street } : {}),
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    addressCountry: "IN",
  },
  areaServed: SITE.city,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="min-h-dvh">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Intro />
        <SmoothScroll />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
