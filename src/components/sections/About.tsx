import Image from "next/image";
import { identity, about, socials } from "@/lib/content";
import Reveal from "@/components/motion/Reveal";
import SocialIcon from "@/components/pixel/SocialIcon";
import { GlowCard } from "@/components/ui/spotlight-card";
import profilePic from "../../../assets/images/profile-icon.jpeg";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-28"
    >
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[7fr_13fr] lg:gap-16">
        <Reveal delay={0}>
          <div className="w-full">
            <GlowCard glowColor="crimson" customSize className="h-full">
              <div className="flex h-full flex-col p-2 text-ink-900 md:p-3">
                <div className="flex justify-center">
                  <div className="rounded-2xl bg-gradient-to-tr from-red-500 to-red-300 p-1">
                    <Image
                      src={profilePic}
                      alt={`Portrait of ${identity.name}`}
                      width={200}
                      height={200}
                      className="size-28 rounded-xl object-cover"
                    />
                  </div>
                </div>

                <h3 className="mt-6 text-center font-display text-xl font-bold tracking-tight text-ink-900">
                  {identity.name}
                </h3>
                <p className="mt-1.5 text-center font-mono text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                  {identity.title}
                </p>

                <dl className="mt-8 space-y-2.5 border-t border-cloud-300 pt-6">
                  {about.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-baseline justify-between gap-4 text-sm"
                    >
                      <dt className="font-mono text-xs uppercase tracking-[0.15em] text-ink-500">
                        {fact.label}
                      </dt>
                      <dd className="text-right font-medium text-ink-900">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex gap-3">
                  {socials.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      title={link.label}
                      aria-label={link.label}
                      className="flex h-11 w-11 items-center justify-center rounded-lg border border-cloud-300 bg-cloud-100 text-ink-700 transition-[background-color,color,border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <SocialIcon kind={link.icon} className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </GlowCard>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex-1">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              {about.eyebrow}
            </p>

            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-4xl">
              {about.headingLead} <span className="text-red-600">{about.headingAccent}</span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-700 sm:text-lg">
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
