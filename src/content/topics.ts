/**
 * What the enquiry section says when someone arrives from a service card's
 * "Discover" link (/contact?about=<id>#enquiry). Keep each claim in line with
 * the service cards in content/home.ts.
 */

export type EnquiryTopic = {
  /** Small label above the heading: the service's name. */
  label: string;
  heading: string;
  intro: string;
  /** Pre-filled in the form's message box; the visitor can change it. */
  message: string;
};

export const enquiryTopics = {
  "nurse-visits": {
    label: "Nurse visits every 10 days",
    heading: "Ask about nurse visits at home",
    intro: "A nurse visits every 10 days to check your blood pressure, sugar, oxygen and medicines in your own home. Leave your number and a Health Manager will explain how visits work and book the first one.",
    message: "I would like to know more about nurse visits at home.",
  },
  doctor: {
    label: "A doctor every month",
    heading: "Ask about monthly doctor consultations",
    intro: "Every month a doctor reads your reports against your last ones and explains them simply. Leave your number and we will call to explain how consultations work on each plan.",
    message: "I would like to know more about the monthly doctor consultations.",
  },
  "lab-tests": {
    label: "Lab tests at home",
    heading: "Ask about lab tests at home",
    intro: "Samples are taken at home and the results go straight to your doctor. Leave your number and we will explain which tests your plan includes.",
    message: "I would like to know more about lab tests at home.",
  },
  "nutrition-fitness": {
    label: "Nutrition and fitness",
    heading: "Ask about nutrition and fitness",
    intro: "A nutritionist and a physical trainer, monthly on most plans, with meals and exercise planned around your health. Leave your number and we will tell you what your plan includes.",
    message: "I would like to know more about the nutritionist and physical trainer.",
  },
  psychologist: {
    label: "Someone to talk to",
    heading: "Ask about talking to a psychologist",
    intro: "A psychologist for worry, low mood, loneliness or poor sleep. Leave your number and a Health Manager will call you back to explain how sessions work.",
    message: "I would like to know more about sessions with a psychologist.",
  },
  "hospital-help": {
    label: "24-hour hospital help",
    heading: "Ask about 24-hour hospital help",
    intro: "When a hospital is needed, we find the right one and specialist, send your history and keep your family informed. In an emergency, call 112 first. Leave your number and we will explain how it works.",
    message: "I would like to know more about hospital help.",
  },
  checkup: {
    label: "Yearly full-body check-up",
    heading: "Ask about the yearly full-body check-up",
    intro: "Heart, eyes, teeth, bones and breathing, all arranged for you once a year. Leave your number and we will explain which plans include it.",
    message: "I would like to know more about the yearly full-body check-up.",
  },
} satisfies Record<string, EnquiryTopic>;

export type EnquiryTopicId = keyof typeof enquiryTopics;

export function enquiryTopic(id: string | null | undefined): EnquiryTopic | undefined {
  return id && Object.hasOwn(enquiryTopics, id) ? enquiryTopics[id as EnquiryTopicId] : undefined;
}
