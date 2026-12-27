"use client";

import { useMemo, useRef } from "react";
import { site } from "@/config/site";
import { storySteps } from "@/content/story";
import { createStoryStore, useScrollSteps } from "@/components/three/scrollStory";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Interactive";
import { StoryStage } from "./StoryStage";

/**
 * Hero and the picture-book story on one pinned 3D stage. Each `data-step`
 * (the hero, then each caption) moves the scene forward. Captions are real
 * HTML, so the story is readable by search engines and screen readers too.
 */
export function HomeStory() {
  const ref = useRef<HTMLDivElement>(null);
  const store = useMemo(() => createStoryStore(), []);
  useScrollSteps(ref, store, 0.55);

  return (
    <section aria-label="How Shri Health looks after you" className="relative">
      <div ref={ref}>
        <div className="sticky top-0 h-svh px-3 pb-3 pt-[4.75rem]">
          <StoryStage store={store} />
        </div>

        <div className="pointer-events-none relative -mt-[100svh]">
          <div data-step className="container-page flex min-h-svh items-start pt-24 sm:items-center sm:pt-20 lg:pl-14">
            <div className="pointer-events-auto max-w-[34rem] rounded-md bg-ivory/85 p-5 backdrop-blur-md sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
              <p className="text-ink-soft">Home health care for older adults in {site.serviceArea}</p>
              <h1 className="type-hero mt-4">Health care that comes home to you.</h1>
              <p className="mt-6 max-w-md text-lg text-ink-soft">
                A nurse every 10 days, a doctor for every report, and a screenless band that keeps watch in between.
              </p>
              <div className="mt-9 flex flex-col gap-3 xs:flex-row">
                <Magnetic>
                  <ButtonLink href="/contact#enquiry" size="lg">
                    Book a home visit
                  </ButtonLink>
                </Magnetic>
                <Magnetic>
                  <ButtonLink href={site.contact.phoneHref} size="lg" variant="secondary">
                    Call {site.contact.phoneDisplay}
                  </ButtonLink>
                </Magnetic>
              </div>
              <p className="mt-10 hidden text-sm text-ink-muted sm:block">Scroll to watch Dadaji’s story</p>
            </div>
          </div>

          <ol>
            {storySteps.map((s, i) => (
              <li key={s.id} data-step className="container-page flex min-h-svh items-start pt-24 sm:items-end sm:pb-12 sm:pt-0 lg:pl-14">
                <article className="pointer-events-auto w-full max-w-[26rem] rounded-md border border-white/70 bg-ivory/85 p-5 shadow-chip backdrop-blur-xl sm:p-7">
                  <p className="text-sm text-ink-muted">
                    {i + 1} of {storySteps.length}
                  </p>
                  <h2 className="mt-1.5 font-serif text-[1.65rem] leading-[1.1] tracking-tight sm:mt-2 sm:text-[2rem]">{s.caption}</h2>
                  <p className="mt-2 text-[0.975rem] text-ink-soft sm:mt-3 sm:text-base">{s.detail}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
