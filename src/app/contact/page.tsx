import { site } from "@/config/site";
import { faqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/seo";
import { AppDownload } from "@/components/sections/AppDownload";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { heroPhoto } from "@/lib/photos";

export const metadata = pageMetadata({
  title: "Contact us",
  description: `Call ${site.contact.phoneDisplay} or leave your number to book a home visit from Shri Health. Health Managers answer 24 hours a day.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact us"
        path="/contact"
        title="Talk to a Health Manager"
        intro="Health Managers answer 24 hours a day. Call us, or leave your number and we will call you back."
        image={heroPhoto("contact", "A care coordinator smiling on a headset", "70% 30%")}
      />
      <EnquirySection source="contact" />
      <FaqList faqs={faqs.filter((f) => /emergency|areas|hospital|smartphone/i.test(f.q))} title="Before you call" />
      <AppDownload />
    </>
  );
}
