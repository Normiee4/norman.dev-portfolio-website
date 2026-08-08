"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { projects, type Project } from "@/lib/content";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/motion/Reveal";

const arrowClasses =
  "flex h-10 w-10 items-center justify-center rounded-lg border border-cloud-400 bg-cloud-50 text-ink-700 shadow-card-sm transition-[border-color,background-color,color] duration-150 hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:pointer-events-none disabled:opacity-40";

const flipVariants = {
  enter: (dir: number) => ({ opacity: 0, rotateY: dir > 0 ? 90 : -90 }),
  center: { opacity: 1, rotateY: 0 },
  exit: (dir: number) => ({ opacity: 0, rotateY: dir > 0 ? -90 : 90 }),
};

function ProjectCard({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion() ?? false;
  const [featuresOpen, setFeaturesOpen] = useState(false);

  return (
    <article className="flex h-full flex-col rounded-2xl border border-cloud-400 bg-cloud-50 p-7 shadow-card transition-[box-shadow,transform] duration-150 hover:-translate-y-1 hover:shadow-card-lg">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink-500">
          {project.kind}
        </p>
        {project.live && (
          <span className="rounded-md bg-red-500 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-cloud-50">
            Live
          </span>
        )}
      </div>

      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink-900">
        {project.name}
      </h3>
      <p className="mt-1 font-mono text-xs font-bold uppercase tracking-[0.15em] text-red-600">
        {project.role}
      </p>

      <div className="mt-5 flex flex-col gap-5">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-500">
            Problem
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
            {project.problem}
          </p>
        </div>

        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-500">
            Solution
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-900">
            {project.purpose}
          </p>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setFeaturesOpen((v) => !v)}
            aria-expanded={featuresOpen}
            aria-controls={`features-${project.name}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-red-600 transition-colors hover:text-red-700"
          >
            Key features ({project.highlights.length})
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-150 ${
                featuresOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {featuresOpen && (
              <motion.ul
                id={`features-${project.name}`}
                initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="mt-2 flex flex-col gap-2 overflow-hidden"
              >
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-700">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                    {item}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-5 flex-1 text-sm leading-relaxed text-ink-600">
        {project.summary}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-cloud-300 bg-cloud-100 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-700 transition-[background-color,border-color] duration-150 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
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
          className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-lg bg-ink-900 px-4 py-2.5 text-sm font-semibold text-cloud-50 shadow-card-sm transition-[background-color,transform,box-shadow] duration-150 hover:bg-ink-700 hover:shadow-card"
        >
          View project
          <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
    </article>
  );
}

export default function Projects() {
  const reduceMotion = useReducedMotion() ?? false;
  const [[index, direction], setPage] = useState<[number, number]>([0, 0]);
  const total = projects.items.length;

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(total - 1, next));
    setPage(([prev]) => [
      clamped,
      clamped === prev ? 0 : clamped > prev ? 1 : -1,
    ]);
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
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              className={arrowClasses}
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => goTo(index + 1)}
              disabled={index === total - 1}
              className={arrowClasses}
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-10 [perspective:1400px]">
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div
              key={projects.items[index].name}
              variants={flipVariants}
              custom={direction}
              initial={reduceMotion ? false : "enter"}
              animate="center"
              exit={reduceMotion ? undefined : "exit"}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              className="mx-auto w-full max-w-2xl"
            >
              <ProjectCard project={projects.items[index]} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {projects.items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to project ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2 w-2 rounded-full transition-colors ${
                i === index ? "bg-red-600" : "bg-cloud-400 hover:bg-cloud-500"
              }`}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
