import { hero } from "@/lib/content";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import TypingText from "@/components/motion/TypingText";

const primaryCtaClasses =
  "inline-flex items-center justify-center border-[3px] border-ink-900 bg-coral-500 px-7 py-3 font-pixel text-[10px] uppercase text-ink-900 shadow-pixel transition-[box-shadow,transform,background-color] duration-100 hover:bg-coral-400 active:translate-x-[2px] active:translate-y-[2px] active:shadow-pixel-sm";

const secondaryCtaClasses =
  "inline-flex items-center justify-center border-[3px] border-ink-900 bg-cloud-50 px-7 py-3 font-pixel text-[10px] uppercase text-ink-900 shadow-pixel transition-[box-shadow,transform,background-color] duration-100 hover:bg-gold-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-pixel-sm";

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-svh flex-col items-center justify-center px-4 py-16 text-center"
    >
      <Parallax amount={24}>
        <Reveal delay={0.05}>
          <p className="pixel-notch-sm mb-8 border-2 border-ink-900 bg-cloud-50 px-4 py-2 font-pixel text-[10px] uppercase text-ink-800 shadow-pixel-sm">
            {hero.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="font-display text-3xl font-bold uppercase leading-tight tracking-[0.02em] text-ink-900 sm:text-5xl lg:text-6xl">
            {hero.titleLead}{" "}
            <span className="text-coral-500">{hero.titleAccent}</span>
          </h1>
        </Reveal>

        <Reveal delay={0.15}>
          <TypingText
            words={hero.roles}
            className="mt-4 block font-pixel text-sm uppercase tracking-wider text-coral-600 sm:text-base"
          />
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-4 font-pixel text-[10px] uppercase text-ink-600">
            {hero.subline}
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-800 sm:text-lg">
            {hero.hook}
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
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
