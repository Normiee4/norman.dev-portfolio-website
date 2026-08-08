import Image from "next/image";
import { hero } from "@/lib/content";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import TypingText from "@/components/motion/TypingText";
import profilePic from "../../../assets/images/linkedin_profile_pic.jpg";

const primaryCtaClasses =
  "inline-flex items-center justify-center rounded-lg bg-ink-900 px-7 py-3 text-sm font-semibold text-cloud-50 shadow-card-sm transition-[background-color,transform,box-shadow] duration-150 hover:bg-ink-700 hover:shadow-card";

const secondaryCtaClasses =
  "inline-flex items-center justify-center rounded-lg border border-cloud-400 bg-cloud-50 px-7 py-3 text-sm font-semibold text-ink-900 shadow-card-sm transition-[border-color,background-color,transform,box-shadow] duration-150 hover:border-ink-300 hover:bg-cloud-100 hover:shadow-card";

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-svh flex-col items-center justify-center px-4 py-16 text-center"
    >
      <Parallax amount={16}>
        <Reveal delay={0}>
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-gradient-to-tr from-red-500 to-red-300 p-1 shadow-card">
              <Image
                src={profilePic}
                alt="Portrait of Norman Bautista"
                width={400}
                height={400}
                priority
                className="size-32 rounded-full border-4 border-cloud-50 object-cover sm:size-36"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mb-8 font-mono text-xs font-bold uppercase tracking-[0.2em] text-red-600">
            {hero.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            {hero.titleLead} <span className="text-red-600">{hero.titleAccent}</span>
          </h1>
        </Reveal>

        <Reveal delay={0.15}>
          <TypingText
            words={hero.roles}
            className="mt-5 block font-mono text-sm font-bold uppercase tracking-[0.2em] text-ink-600 sm:text-base"
          />
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.15em] text-ink-500">
            {hero.subline}
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg">
            {hero.hook}
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href={hero.primaryCta.href} className={primaryCtaClasses}>
              {hero.primaryCta.label}
            </a>
            <a href={hero.secondaryCta.href} className={secondaryCtaClasses}>
              {hero.secondaryCta.label}
            </a>
          </div>
        </Reveal>
      </Parallax>
    </section>
  );
}
