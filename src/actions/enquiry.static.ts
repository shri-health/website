import { site } from "@/config/site";
import { enquirySchema, type EnquiryField, type EnquiryState } from "@/lib/enquiry";

/**
 * Stand-in for the `submitEnquiry` server action on the GitHub Pages build,
 * which has no server. Same validation; on success the visitor is handed a
 * WhatsApp message with their details filled in. next.config.ts swaps this in.
 */
export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;
  if (raw.company) return { status: "success", name: "there", phone: "" };

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<EnquiryField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as EnquiryField;
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted details.", fieldErrors, values: raw };
  }

  const e = parsed.data;
  const text = [
    `Hello ${site.name}, please call me back.`,
    `Name: ${e.name}`,
    `Mobile: +91 ${e.phone}`,
    `City or area: ${e.city || "Not given"}`,
    `Care is for: ${e.forWhom}`,
    `Best time to call: ${e.callTime}`,
    e.message ? `\n${e.message}` : "",
  ].join("\n");

  return { status: "success", name: e.name.split(" ")[0], phone: e.phone, whatsappHref: `${site.contact.whatsappHref}?text=${encodeURIComponent(text.trim())}` };
}
