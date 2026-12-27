/**
 * Home page copy, laid out like the Dantora template: hero, why, services rail,
 * about with numbers, care team rail, contact. Facts come from the HMaaS
 * document and plans; nothing here is a made-up statistic.
 *
 * Images: every `img` is optional. Drop real photos into /public/images/photos
 * and point these paths at them (see WEBSITE_GUIDE.md, "Photography").
 */

export const hero = {
  eyebrow: "About Shri Health",
  title: "Health care that comes home, and stays all year",
  body: "Nurse visits, doctor reviews, lab tests and a screenless health band, all at home, with results explained in words you actually understand.",
  trust: "Doctor-led care at home across Delhi NCR",
  chips: ["Nurse visits", "Doctor consultations", "Lab tests at home", "Health band", "Health Manager"],
};

export const why = {
  eyebrow: "Why Shri Health",
  title: "One team, one record, all year behind you",
  body: "No running between clinics, no repeated tests, no reports nobody explains. Your nurse, doctor and Health Manager share one record of your health and decide together.",
  /** Openly licensed photos, credited on /credits. */
  photos: [
    { src: "/images/photos/elderly-couple.webp", alt: "An elderly couple sitting together at home", top: false },
    { src: "/images/photos/elderly-woman.webp", alt: "A smiling grandmother in a sari", top: true },
    { src: "/images/photos/grandson-selfie.webp", alt: "A grandson taking a selfie with his grandmother", top: false },
  ],
};

export type ServiceCard = {
  title: string;
  tone: "butter" | "green" | "image" | "ink";
  img?: string;
  alt?: string;
  links?: string[];
  body?: string;
};

export const services = {
  eyebrow: "What more Shri Health provides",
  title: "Beyond the band: everything your health needs, at home",
  body: "The band is how we notice. These are the people and services that act on it, all year, in your own home.",
  cards: [
    { title: "Your Health Manager", tone: "butter", links: ["Weekly check-ins", "24-hour help line", "Hospital and specialist help"] },
    { title: "Nurse visits every 10 days", tone: "image", img: "/images/photos/nurse-bp-home.webp", alt: "A carer checking on an elderly man at home", body: "Blood pressure, sugar, oxygen and medicines, checked in your own home." },
    { title: "A doctor every month", tone: "image", img: "/images/photos/doctor-consult.webp", alt: "A doctor going through notes with an elderly patient", body: "Every report read against your last one, and explained simply." },
    { title: "Lab tests at home", tone: "image", img: "/images/photos/lab-tubes.webp", alt: "Blood sample tubes ready for the lab", body: "Samples taken at home; results go to your doctor." },
    { title: "Nutrition and fitness", tone: "butter", body: "A nutritionist and a physical trainer, monthly on most plans." },
    { title: "Someone to talk to", tone: "green", body: "A psychologist for worry, low mood, loneliness or poor sleep." },
    { title: "24-hour hospital help", tone: "ink", body: "The right hospital, specialist and admission when it matters." },
    { title: "Yearly full-body check-up", tone: "image", img: "/images/photos/lab-india.webp", alt: "A technician at work in a pathology lab", body: "Heart, eyes, teeth, bones and breathing, all arranged for you." },
  ] as ServiceCard[],
};

export const about = {
  eyebrow: "About the care",
  stats: [
    { value: "10", unit: "days", label: "Between nurse visits" },
    { value: "3", unit: "×", label: "Nurse visits a month" },
    { value: "24", unit: "/7", label: "Health Manager on call" },
    { value: "365", unit: "", label: "Days looked after" },
  ],
  /** Rendered with the quiet parts in grey and the key idea in black. */
  statement: [
    { text: "Shri Health is a care team built around one idea:", strong: false },
    { text: "health should not wait for an emergency.", strong: true },
    { text: "Nurses, doctors and partner labs work as one,", strong: false },
    { text: "and every result reaches your doctor, and your family, without you chasing it.", strong: true },
  ],
};

export type TeamCard = { role: string; does: string; img?: string };

export const team = {
  eyebrow: "Your care team",
  title: "The people you’ll actually see, every visit.",
  cards: [
    { role: "Health Manager", does: "Your one point of contact, day and night" },
    { role: "Nurse", does: "Visits every 10 days", img: "/images/photos/carer-bp-floor.webp" },
    { role: "Doctor", does: "Reviews every report, monthly" },
    { role: "Nutritionist", does: "Meals planned around your health" },
    { role: "Physical trainer", does: "Safe strength and balance", img: "/images/photos/physio-elderly.webp" },
    { role: "Psychologist", does: "Someone to talk to" },
  ] as TeamCard[],
};

export const contact = {
  eyebrow: "Get in touch",
  title: "Not sure which plan you need? Ask us.",
  body: "Leave your details and a Health Manager will call you back to understand your needs and suggest the right plan.",
};
