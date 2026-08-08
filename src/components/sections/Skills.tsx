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
              <div className="flex h-full flex-col rounded-2xl border border-cloud-400 bg-cloud-50 p-6 shadow-card transition-[box-shadow,transform] duration-150 hover:-translate-y-1 hover:shadow-card-lg">
                <h3 className="pb-3 font-display text-lg font-bold tracking-tight text-ink-900">
                  {group.title}
                </h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-cloud-300 bg-cloud-100 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-700 transition-[background-color,border-color] duration-150 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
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
