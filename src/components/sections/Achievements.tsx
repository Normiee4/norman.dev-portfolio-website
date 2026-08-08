import { BadgeCheck, Trophy } from "lucide-react";
import { achievements, certifications } from "@/lib/content";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import { GlowCard } from "@/components/ui/spotlight-card";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-28"
    >
      <Reveal>
        <SectionHeading
          eyebrow={achievements.eyebrow}
          lead={achievements.headingLead}
          accent={achievements.headingAccent}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal delay={0.05} className="h-full">
            <GlowCard glowColor="crimson" customSize className="h-full">
              <div className="flex h-full flex-col p-1 text-ink-900 md:p-2">
                <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  Awards & Activities
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {achievements.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-ink-700"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </GlowCard>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <GlowCard glowColor="crimson" customSize className="h-full">
              <div className="flex h-full flex-col p-1 text-ink-900 md:p-2">
                <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                  <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                  {certifications.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {certifications.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-ink-700"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </GlowCard>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
