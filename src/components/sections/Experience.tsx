import { experience, achievements } from "@/lib/content";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/motion/Reveal";

function QuestIcon() {
  return (
    <svg
      viewBox="0 0 8 8"
      aria-hidden="true"
      className="h-3 w-3"
      shapeRendering="crispEdges"
    >
      <g fill="currentColor">
        <rect x="3" y="1" width="1" height="1" />
        <rect x="3" y="2" width="1" height="1" />
        <rect x="4" y="2" width="1" height="1" />
        <rect x="5" y="3" width="1" height="1" />
        <rect x="2" y="3" width="1" height="1" />
        <rect x="3" y="4" width="1" height="1" />
        <rect x="4" y="4" width="1" height="1" />
        <rect x="3" y="5" width="1" height="1" />
        <rect x="3" y="6" width="1" height="1" />
        <rect x="2" y="2" width="1" height="1" />
        <rect x="2" y="4" width="1" height="1" />
        <rect x="4" y="4" width="1" height="1" />
      </g>
    </svg>
  );
}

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

        <div className="pixel-notch mt-10 border-[3px] border-ink-900 bg-cloud-50 p-6 shadow-pixel md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b-[3px] border-ink-900 pb-6">
            <div>
              <p className="font-pixel text-[9px] uppercase text-coral-600">
                {experience.period}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-[0.02em] text-ink-900 sm:text-2xl">
                {experience.role}
              </h3>
              <p className="mt-1 text-sm font-semibold text-ink-700">
                {experience.company}
              </p>
            </div>
            <div className="flex max-w-[16rem] flex-wrap gap-2">
              {experience.stack.map((tech) => (
                <span
                  key={tech}
                  className="border-2 border-ink-900 bg-cloud-100 px-2 py-1 font-pixel text-[8px] uppercase text-ink-800"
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
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-2 border-ink-900 bg-gold-100 text-ink-900">
                      <QuestIcon />
                    </span>
                    {i < experience.highlights.length - 1 && (
                      <span className="w-[3px] flex-1 bg-ink-900" />
                    )}
                  </div>
                  <div className="pb-1">
                    <p className="font-pixel text-[9px] uppercase text-coral-600">
                      {item.tag}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-800">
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
          <p className="font-pixel text-[9px] uppercase text-ink-600">
            Quest bonus:
          </p>
          {achievements.items.map((item, i) => (
            <Reveal key={item} delay={i * 0.04}>
              <span className="border-2 border-ink-900 bg-mint-100 px-3 py-1.5 font-pixel text-[8px] uppercase text-ink-800 transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-mint-200">
                {item}
              </span>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
