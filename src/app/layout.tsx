import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader, Schibsted_Grotesk } from "next/font/google";
import { site } from "@/config/site";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Preloader, preloaderBootScript } from "@/components/layout/Preloader";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import "./globals.css";

/* Geist: clean, modern sans for all body text and interface. */
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

/* Geist Mono: small technical labels only (section indices, data readouts). */
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

/* Schibsted Grotesk: display headlines. Newsreader italic: the occasional accent phrase. */
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap", weight: ["400", "500", "600"] });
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
  themeColor: "#f3efe7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${geist.variable} ${geistMono.variable} ${newsreader.variable} ${schibsted.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderBootScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Preloader />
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
