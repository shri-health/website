import type { Metadata } from "next";
import { site } from "@/config/site";
import type { Faq } from "@/content/faqs";
import { allPlans, type BillingPeriod } from "@/content/plans";

/**
 * Per-page metadata with consistent canonical, Open Graph and Twitter tags.
 * Every page calls this instead of writing its own metadata object.
 */
export function pageMetadata({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title ? `${title} | ${site.name}` : `${site.name}: home health care for older adults`,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: "website",
    },
    twitter: { card: "summary_large_image" },
  };
}

/* ------------------------------------------------------- Structured data */

const orgId = `${site.url}/#organization`;

export function organizationSchema() {
  const { contact } = site;
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalOrganization", "MedicalBusiness"],
    "@id": orgId,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/brand/emblem.png`,
    description: site.description,
    slogan: site.tagline,
    telephone: contact.phoneHref.replace("tel:", ""),
    email: contact.email,
    areaServed: site.serviceArea,
    medicalSpecialty: ["PrimaryCare", "Geriatric", "PreventiveMedicine"],
    founder: { "@type": "Person", name: site.founder.name },
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street || undefined,
      addressLocality: contact.address.locality,
      addressRegion: contact.address.region,
      postalCode: contact.address.postalCode || undefined,
      addressCountry: contact.address.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contact.phoneHref.replace("tel:", ""),
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
      hoursAvailable: { "@type": "OpeningHoursSpecification", opens: "00:00", closes: "23:59" },
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    publisher: { "@id": orgId },
    inLanguage: "en-IN",
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

const isoPeriod: Record<BillingPeriod, { value: number; unit: string }> = {
  month: { value: 1, unit: "MON" },
  quarter: { value: 3, unit: "MON" },
  "half-year": { value: 6, unit: "MON" },
  year: { value: 1, unit: "ANN" },
};

export function plansSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Home health management membership",
    provider: { "@id": orgId },
    areaServed: site.serviceArea,
    offers: allPlans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.summary,
      priceCurrency: "INR",
      price: p.price,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.price,
        priceCurrency: "INR",
        billingDuration: isoPeriod[p.period].value,
        unitCode: isoPeriod[p.period].unit,
      },
      url: `${site.url}/plans#${p.id}`,
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}
