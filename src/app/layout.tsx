import type { Metadata, Viewport } from "next";
import { Geist_Mono, Google_Sans, Newsreader } from "next/font/google";
import { site } from "@/config/site";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import "./globals.css";

/* Google Sans: one friendly, very legible family for everything. */
const gsans = Google_Sans({ subsets: ["latin"], variable: "--font-gsans", display: "swap", weight: ["400", "500"] });

/* Geist Mono: small technical labels only (section indices, data readouts). */
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

/* Newsreader italic: the occasional accent phrase. */
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap", weight: ["400", "500"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: home health care for older adults`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "home health care",
    "elderly care at home",
    "nurse home visit",
    "blood test at home",
    "senior health plan",
    "health manager",
    "preventive health check-up",
    "care for parents",
    site.serviceArea,
  ],
  authors: [{ name: site.legalName }],
  formatDetection: { telephone: true, email: true, address: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#edf2ef",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${gsans.variable} ${geistMono.variable} ${newsreader.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
        <SmoothScroll />
      </body>
    </html>
  );
}
