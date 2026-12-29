import { pageMetadata } from "@/lib/seo";
import { Callback } from "@/components/sections/Callback";
import { Hospitals, Team } from "@/components/sections/CareSections";
import { PageIntro } from "@/components/sections/PageIntro";

export const metadata = pageMetadata({
  title: "Team and partner hospitals",
  description: "A multidisciplinary team around your file, from your Health Manager to physicians, specialists, nurses, nutritionists and psychologists, and a network of partner hospitals you choose from.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <PageIntro
        crumb="Team & partner hospitals"
        path="/team"
        title="A team you can name, and the hospital you choose."
        intro="Doctors, nurses, nutritionists, psychologists and trainers work around one health record, with established hospitals and laboratories behind them."
        secondary={{ href: "#hospitals", label: "Partner hospitals" }}
      />
      <Team />
      <Hospitals detailed />
      <Callback source="team" />
    </>
  );
}
