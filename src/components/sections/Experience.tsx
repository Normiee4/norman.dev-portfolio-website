import { experience, achievements } from "@/lib/content";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/motion/Reveal";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-28"
    >
      <Reveal>
        <SectionHeading
          eyebrow={experience.eyebrow}
          lead={experience.headingLead}
          accent={experience.headingAccent}
        />

        <div className="mt-10 rounded-2xl border border-cloud-400 bg-cloud-50 p-6 shadow-card md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cloud-300 pb-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-red-600">
                {experience.period}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
                {experience.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-ink-600">
                {experience.company}
              </p>
            </div>
            <div className="flex max-w-[16rem] flex-wrap gap-2">
              {experience.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-cloud-300 bg-cloud-100 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <ol className="mt-6 flex flex-col gap-6">
            {experience.highlights.map((item, i) => (
              <Reveal key={item.tag} delay={i * 0.06}>
                <li className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-red-600" />
                    {i < experience.highlights.length - 1 && (
                      <span className="w-px flex-1 bg-cloud-400" />
                    )}
                  </div>
                  <div className="pb-1">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink-900">
                      {item.tag}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                      {item.text}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink-500">
            {achievements.headingLead}
          </p>
          {achievements.items.map((item, i) => (
            <Reveal key={item} delay={i * 0.04}>
              <span className="rounded-md border border-cloud-300 bg-cloud-50 px-3 py-1.5 text-xs font-medium text-ink-700 transition-[background-color,border-color] duration-150 hover:border-red-200 hover:bg-red-50">
                {item}
              </span>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
