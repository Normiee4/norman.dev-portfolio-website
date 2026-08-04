import { identity, about, socials } from "@/lib/content";
import Reveal from "@/components/motion/Reveal";
import Avatar from "@/components/pixel/Avatar";
import SocialIcon from "@/components/pixel/SocialIcon";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-28"
    >
      <div className="flex flex-col items-center gap-12 md:flex-row md:items-start md:gap-10 lg:gap-16">
        <Reveal delay={0}>
          <div className="w-full max-w-sm shrink-0">
            <div className="pixel-notch border-[3px] border-ink-900 bg-cloud-50 p-8 shadow-pixel transition-[box-shadow,transform] duration-150 hover:-translate-y-1 hover:shadow-pixel-lg">
              <div className="flex justify-center">
                <Avatar className="pixelated h-24 w-24" />
              </div>

              <h3 className="mt-4 text-center font-display text-xl font-bold uppercase tracking-[0.02em] text-ink-900">
                {identity.name}
              </h3>
              <p className="mt-1 text-center font-pixel text-[10px] uppercase text-coral-600">
                {identity.title}
              </p>

              <dl className="mt-6 space-y-2 border-t-[3px] border-ink-900 pt-4">
                {about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-3 text-sm"
                  >
                    <dt className="font-pixel text-[9px] uppercase text-ink-600">
                      {fact.label}
                    </dt>
                    <dd className="text-right text-ink-800">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex gap-3">
                {socials.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    title={link.label}
                    aria-label={link.label}
                    className="flex h-12 w-12 items-center justify-center border-[3px] border-ink-900 bg-cloud-100 text-ink-800 shadow-pixel-sm transition-[box-shadow,transform,background-color] duration-150 hover:-translate-y-1 hover:bg-gold-100 hover:shadow-pixel"
                  >
                    <SocialIcon kind={link.icon} className="h-12 w-12" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex-1">
            <p className="pixel-notch-sm inline-block border-2 border-ink-900 bg-cloud-50 px-4 py-2 font-pixel text-[10px] uppercase text-ink-800 shadow-pixel-sm">
              {about.eyebrow}
            </p>

            <h2 className="mt-6 font-display text-3xl font-bold uppercase leading-tight tracking-[0.02em] text-ink-900 sm:text-4xl">
              {about.headingLead}{" "}
              <span className="text-coral-500">{about.headingAccent}</span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-800 sm:text-lg">
              {about.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
