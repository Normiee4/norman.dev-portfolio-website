import { skills } from "@/lib/content";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/motion/Reveal";

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-28"
    >
      <Reveal>
        <SectionHeading
          eyebrow={skills.eyebrow}
          lead={skills.headingLead}
          accent={skills.headingAccent}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08}>
              <div className="pixel-notch flex h-full flex-col border-[3px] border-ink-900 bg-cloud-50 p-5 shadow-pixel transition-[box-shadow,transform] duration-150 hover:-translate-y-1 hover:shadow-pixel-lg">
                <h3 className="border-b-[3px] border-ink-900 pb-3 font-display text-lg font-bold uppercase tracking-[0.02em] text-ink-900">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-2 border-ink-900 bg-cloud-100 px-2.5 py-1.5 font-pixel text-[8px] uppercase text-ink-800 transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-gold-100"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
