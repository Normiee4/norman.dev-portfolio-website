"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { projects } from "@/lib/content";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import Cloud from "@/components/pixel/Cloud";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 8 8"
      aria-hidden="true"
      className="h-3 w-3"
      shapeRendering="crispEdges"
    >
      <g fill="currentColor">
        {direction === "left" ? (
          <>
            <rect x="1" y="3" width="2" height="2" />
            <rect x="3" y="2" width="2" height="2" />
            <rect x="3" y="4" width="2" height="2" />
          </>
        ) : (
          <>
            <rect x="5" y="3" width="2" height="2" />
            <rect x="3" y="2" width="2" height="2" />
            <rect x="3" y="4" width="2" height="2" />
          </>
        )}
      </g>
    </svg>
  );
}

const arrowClasses =
  "flex h-10 w-10 items-center justify-center border-[3px] border-ink-900 bg-cloud-50 text-ink-900 shadow-pixel-sm transition-colors hover:bg-gold-100 active:translate-x-[1px] active:translate-y-[1px] disabled:pointer-events-none disabled:opacity-40";

export default function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const total = projects.items.length;

  const cardWidth = () => {
    const card = trackRef.current?.querySelector<HTMLElement>("[data-card]");
    return card?.offsetWidth ?? 320;
  };

  const scrollToIndex = (i: number) => {
    const next = Math.max(0, Math.min(total - 1, i));
    setIndex(next);
    trackRef.current?.scrollTo({
      left: next * cardWidth(),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / cardWidth());
    if (i !== index) {
      setIndex(Math.max(0, Math.min(total - 1, i)));
    }
  };

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-28"
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={projects.eyebrow}
            lead={projects.headingLead}
            accent={projects.headingAccent}
          />
          <div className="flex gap-3">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => scrollToIndex(index - 1)}
              disabled={index === 0}
              className={arrowClasses}
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => scrollToIndex(index + 1)}
              disabled={index === total - 1}
              className={arrowClasses}
            >
              <Chevron direction="right" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="scrollbar-hide mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {projects.items.map((project, i) => (
            <Reveal
              key={project.name}
              delay={i * 0.06}
              className="w-[85%] max-w-md shrink-0 snap-start"
            >
              <article
                data-card
                className="pixel-notch relative h-full border-[3px] border-ink-900 bg-cloud-50 p-3 shadow-pixel transition-[box-shadow,transform] duration-150 hover:-translate-y-1 hover:shadow-pixel-lg"
              >
              <Cloud className="absolute right-3 top-3 h-6 w-9 text-cloud-400" />
              <div className="flex h-full min-h-[320px] flex-col border-2 border-cloud-300 bg-cloud-100 p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-pixel text-[9px] uppercase text-ink-600">
                    {project.kind}
                  </p>
                  {project.live && (
                    <span className="border-2 border-ink-900 bg-mint-500 px-2 py-0.5 font-pixel text-[8px] uppercase text-ink-900">
                      Live
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.02em] text-ink-900">
                  {project.name}
                </h3>
                <p className="mt-1 font-pixel text-[9px] uppercase text-coral-600">
                  {project.role}
                </p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-800">
                  {project.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border-2 border-ink-900 bg-cloud-50 px-2 py-1 font-pixel text-[8px] uppercase text-ink-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.live && project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex justify-center border-[3px] border-ink-900 bg-coral-500 px-4 py-2.5 font-pixel text-[9px] uppercase text-ink-900 shadow-pixel-sm transition-[box-shadow,transform,background-color] duration-100 hover:bg-coral-400 active:translate-x-[2px] active:translate-y-[2px] active:shadow-pixel-sm"
                  >
                    View project
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {projects.items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to project ${i + 1}`}
              onClick={() => scrollToIndex(i)}
              className={`h-3 w-3 border-2 border-ink-900 transition-colors ${
                i === index ? "bg-coral-500" : "bg-cloud-50 hover:bg-gold-100"
              }`}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
