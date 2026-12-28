import { z } from "zod";

/** Shared by the form (client) and the server action, so rules never drift apart. */

export const enquiryFor = ["Myself", "My parent or parents", "Someone else in my family"] as const;
export const callTimes = ["Any time", "Morning (9 am to 12 pm)", "Afternoon (12 pm to 4 pm)", "Evening (4 pm to 8 pm)"] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Please use a shorter name."),
  phone: z
    .string()
    .transform((v) => v.replace(/[\s\-()]/g, "").replace(/^(\+91|0091|0)/, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Please enter a 10-digit mobile number, for example 98765 43210.")),
  city: z.string().trim().max(80).optional().default(""),
  forWhom: z.enum(enquiryFor, { message: "Please choose who the care is for." }),
  callTime: z.enum(callTimes).default("Any time"),
  message: z.string().trim().max(1000, "Please keep your message under 1000 characters.").optional().default(""),
  consent: z.literal("on", { message: "Please agree so we can call you back." }),
  source: z.string().max(40).optional().default("website"),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof EnquiryInput;

export type EnquiryState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors: Partial<Record<EnquiryField, string>>; values: Record<string, string> }
  | { status: "success"; name: string; phone: string; /** GitHub Pages build: the request is sent by the visitor on WhatsApp. */ whatsappHref?: string };
