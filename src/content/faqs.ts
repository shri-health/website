import { site } from "@/config/site";

export type Faq = { q: string; a: string };

/** Answers are plain text so they can be reused in FAQPage structured data. */
export const faqs: Faq[] = [
  {
    q: "Who is Shri Health for?",
    a: "Anyone who wants their health looked after properly all year, without running to hospitals. Most of our members are over 60, live with a long-term condition such as diabetes or blood pressure, or have children who live in another city.",
  },
  {
    q: "Do I have to go to a hospital or lab?",
    a: "Almost never. Nurse visits, blood samples and most check-ups happen at home. Doctor consultations can be at home or on a video call. For the yearly full check-up, we book the hospital visit and arrange everything for you.",
  },
  {
    q: "Do I need a smartphone to use Shri Health?",
    a: "No. The app is helpful, but everything can be done over the phone with your Health Manager. If a family member uses the app on your behalf, that works too.",
  },
  {
    q: "What does the health band do, and is it difficult to use?",
    a: "You wear it like a simple wristband. There is no screen and nothing to press. It records heart rate, sleep and steps on its own, and your Health Manager reviews the trends every week. The band does not diagnose illness; it helps your care team notice changes early.",
  },
  {
    q: "Is this health insurance?",
    a: "No. Shri Health is a care membership. We keep you healthy and catch problems early. Hospital admission, emergencies, surgery and medicines are not included, so we recommend keeping your health insurance as well.",
  },
  {
    q: "What happens in an emergency?",
    a: "Always call 112 for an ambulance first. Then call your Health Manager, any time of day or night. They will help with hospital admission, share your medical history with the doctors and keep your family informed. Emergency treatment costs are not part of the membership.",
  },
  {
    q: "Can I buy a plan for my parents?",
    a: "Yes, many of our members are enrolled by their children. You can pay, receive updates with your parent’s permission and speak to their Health Manager whenever you need to.",
  },
  {
    q: "Which areas do you serve?",
    a: `We currently provide home visits in ${site.serviceArea}. Call us or send an enquiry and we will confirm your area straight away.`,
  },
];
