import { site } from "@/config/site";
import { faqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/seo";
import { AppDownload } from "@/components/sections/AppDownload";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FaqList } from "@/components/sections/FaqList";

export const metadata = pageMetadata({
  title: "Contact us",
  description: `Call ${site.contact.phoneDisplay} or leave your number to book a home visit from Shri Health. Health Managers answer 24 hours a day.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <EnquirySection source="contact" headingLevel="h1" title="Talk to a Health Manager" className="!pt-36 lg:!pt-44" />
      <FaqList faqs={faqs.filter((f) => /emergency|areas|hospital|smartphone/i.test(f.q))} title="Before you call" />
      <AppDownload />
    </>
  );
}
