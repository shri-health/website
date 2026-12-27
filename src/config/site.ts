/**
 * Single source of truth for business details. Every phone number, link and
 * address on the site reads from here, so a change is made once.
 *
 * TODO(client): replace every value marked TODO before launch.
 */
export const site = {
  name: "Shri Health",
  legalName: "Shri Healthcare",
  tagline: "Your health, our priority.",
  description:
    "Home health care for older adults. A nurse visits every 10 days, doctors review every report, and a screenless health band keeps watch in between. One Health Manager to call, all year.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.shrihealthcare.in").replace(/\/$/, ""), // TODO(client): final domain
  locale: "en_IN",
  serviceArea: "Delhi NCR", // TODO(client): confirm cities served
  founded: "2026",

  contact: {
    phoneDisplay: "+91 90000 00000", // TODO(client)
    phoneHref: "tel:+919000000000", // TODO(client)
    whatsappHref: "https://wa.me/919000000000", // TODO(client)
    email: "care@shrihealthcare.in", // TODO(client)
    hours: "Health Managers answer calls 24 hours a day, every day",
    address: {
      street: "", // TODO(client)
      locality: "Gurugram",
      region: "Haryana",
      postalCode: "",
      country: "IN",
    },
  },

  apps: {
    playStore: "https://play.google.com/store/apps/details?id=in.shrihealthcare.app", // TODO(client)
    appStore: "https://apps.apple.com/in/app/shri-health/id0000000000", // TODO(client)
  },

  founder: {
    name: "Siddhant Nagar",
    credentials: "BA LLB (Hons.), Master’s in Public Policy (Science, Technology & Innovation), IIT Delhi",
  },
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Body Atlas", href: "/#body-atlas" },
  { label: "Plans", href: "/plans" },
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavItem[] = [
  ...mainNav,
  { label: "Book a home visit", href: "/contact#enquiry" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "3D model credits", href: "/credits" },
];
