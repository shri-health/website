import type { EnquiryTopicId } from "./topics";
/**
 * Home page copy, laid out like the Dantora template: hero, why, services rail,
 * about with numbers, care team rail, contact. Facts come from the HMaaS
 * document and plans; nothing here is a made-up statistic.
 *
 * Images: every `img` is optional. Drop real photos into /public/images/photos
 * and point these paths at them (see WEBSITE_GUIDE.md, "Photography").
 */

export const hero = {
  eyebrow: "Your longevity partner",
  title: "Health care that comes home, and stays all year",
  body: "Nurse visits, doctor reviews, lab tests and a screenless health band, all at home, with results explained in words you actually understand.",
  trust: "Doctor-led care at home across Delhi NCR",
  chips: ["Nurse visits", "Doctor consultations", "Lab tests at home", "Health band", "Health Manager"],
};

export const why = {
  eyebrow: "Why Shri Health",
  title: "One team, one record, all year behind you",
  body: "No running between clinics, no repeated tests, no reports nobody explains. Your nurse, doctor and Health Manager share one record of your health and decide together.",
  /** Optional photo row under the text: { src, alt, top? }. Empty = hidden. */
  photos: [
    { src: "/images/photos/why-1.webp", alt: "Four older friends laughing together outdoors" },
    { src: "/images/photos/why-2.webp", alt: "A smiling older man with his doctor" },
    { src: "/images/photos/why-3.webp", alt: "An older couple laughing on a garden bench" },
  ] as { src: string; alt: string; top?: boolean }[],
};

export type ServiceCard = {
  title: string;
  tone: "butter" | "green" | "image" | "ink";
  img?: string;
  /** CSS object-position for the crop */
  pos?: string;
  /** Enquiry topic its "Enquire now" link opens on the contact page (content/topics.ts). */
  topic?: EnquiryTopicId;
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
    { title: "Nurse visits every 10 days", topic: "nurse-visits", tone: "image", img: "/images/photos/nurse-visit.webp", alt: "A nurse taking an older man’s blood pressure at home", body: "Blood pressure, sugar, oxygen and medicines, checked in your own home." },
    { title: "A doctor every month", topic: "doctor", tone: "image", img: "/images/photos/doctor-consult.webp", alt: "A doctor reassuring an older woman during a consultation", body: "Every report read against your last one, and explained simply." },
    { title: "Lab tests at home", topic: "lab-tests", tone: "image", img: "/images/photos/lab-test.webp", alt: "A phlebotomist taking a blood sample from an older man at home", body: "Samples taken at home; results go to your doctor." },
    { title: "Nutrition and fitness", topic: "nutrition-fitness", tone: "image", img: "/images/photos/team-nutritionist.webp", pos: "45% center", alt: "A nutritionist going through a meal plan with an older woman", body: "A nutritionist and a physical trainer, monthly on most plans." },
    { title: "Someone to talk to", topic: "psychologist", tone: "image", img: "/images/photos/team-psychologist.webp", pos: "6% center", alt: "A psychologist listening to an older woman", body: "A psychologist for worry, low mood, loneliness or poor sleep." },
    { title: "24-hour hospital help", topic: "hospital-help", tone: "image", img: "/images/photos/hospital-help.webp", pos: "40% center", alt: "A nurse helping an older man in a wheelchair", body: "The right hospital, specialist and admission when it matters." },
    { title: "Yearly full-body check-up", topic: "checkup", tone: "image", img: "/images/photos/checkup.webp", alt: "A nurse checking an older man’s blood pressure with his wife beside him", body: "Heart, eyes, teeth, bones and breathing, all arranged for you." },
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

export type TeamCard = { role: string; does: string; img?: string; /** CSS object-position for the crop */ pos?: string };

export const team = {
  eyebrow: "Your care team",
  title: "The people you’ll actually see, every visit.",
  cards: [
    { role: "Health Manager", does: "Your one point of contact, day and night", img: "/images/photos/step-call.webp", pos: "40% center" },
    { role: "Nurse", does: "Visits every 10 days", img: "/images/photos/team-nurse.webp", pos: "center" },
    { role: "Doctor", does: "Reviews every report, monthly", img: "/images/photos/team-doctor.webp", pos: "center top" },
    { role: "Nutritionist", does: "Meals planned around your health", img: "/images/photos/team-nutritionist.webp", pos: "40% center" },
    { role: "Physical trainer", does: "Safe strength and balance", img: "/images/photos/team-trainer.webp", pos: "48% center" },
    { role: "Psychologist", does: "Someone to talk to", img: "/images/photos/team-psychologist.webp", pos: "6% center" },
  ] as TeamCard[],
};

export const contact = {
  eyebrow: "Get in touch",
  title: "Not sure which plan you need? Ask us.",
  body: "Leave your details and a Health Manager will call you back to understand your needs and suggest the right plan.",
};
