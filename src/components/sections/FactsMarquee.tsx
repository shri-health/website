import Image from "next/image";
import { Marquee } from "@/components/motion/Interactive";
import emblem from "../../../public/brand/emblem.png";

const facts = ["A nurse every 10 days", "A doctor every month", "A Health Manager, day and night", "Blood tests at home", "A screenless band", "Reports in plain words"];

/** A slow ribbon of what members get, separated by the logo emblem. Pauses on hover. */
export function FactsMarquee() {
  return (
    <div className="border-y border-line bg-ivory py-6" aria-label="What every member gets">
      <Marquee speed={45}>
        {facts.map((f) => (
          <span key={f} className="flex items-center">
            <span className="whitespace-nowrap px-8 font-display text-[clamp(1.6rem,1rem+2vw,2.75rem)] tracking-tight">{f}</span>
            <Image src={emblem} alt="" className="size-8 opacity-80" sizes="32px" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
