import type { Metadata, Viewport } from "next";
import { Geist_Mono, Google_Sans } from "next/font/google";
import { site } from "@/config/site";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import "./globals.css";

/* Google Sans everywhere, as on the previous website. */
const gsans = Google_Sans({ subsets: ["latin"], variable: "--font-google-sans", display: "swap", weight: ["400", "500"], style: ["normal", "italic"] });

/* Geist Mono: the small "Most chosen" tag on plan cards. */
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.legalName}: Health Management as a Service`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "health management as a service",
    "HMaaS",
    "health membership",
    "personal health manager",
    "nurse home visit",
    "preventive health check-up",
    "wearable health tracking",
    "care for parents",
    site.serviceArea,
  ],
  authors: [{ name: site.legalName }],
  formatDetection: { telephone: true, email: true, address: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${gsans.variable} ${geistMono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
