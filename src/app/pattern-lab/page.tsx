import { Rocket, Code2, Zap } from "lucide-react";
import { BGPattern, type BGPatternVariant, type BGPatternMask } from "@/components/ui/bg-pattern";
import { GlowCard } from "@/components/ui/spotlight-card";

const tiles: { variant: BGPatternVariant; mask: BGPatternMask; label: string }[] = [
  { variant: "grid", mask: "fade-edges", label: "grid / fade-edges" },
  { variant: "dots", mask: "fade-center", label: "dots / fade-center" },
  { variant: "diagonal-stripes", mask: "fade-y", label: "diagonal-stripes / fade-y" },
  { variant: "horizontal-lines", mask: "fade-right", label: "horizontal-lines / fade-right" },
  { variant: "vertical-lines", mask: "fade-bottom", label: "vertical-lines / fade-bottom" },
  { variant: "checkerboard", mask: "fade-top", label: "checkerboard / fade-top" },
];

const inks = [
  { className: "text-ink-300", label: "ink-300" },
  { className: "text-ink-400/60", label: "ink-400 / 60%" },
  { className: "text-cloud-700/40", label: "cloud-700 / 40%" },
];

export default function PatternLab() {
  return (
    <main className="min-h-screen bg-cloud-100 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-red-600">
          Pattern Lab
        </p>
        <h1 className="mb-2 font-display text-3xl font-bold tracking-tight text-ink-900">
          BGPattern variants on white
        </h1>
        <p className="mb-10 font-mono text-sm text-ink-600">
          Temporary preview — pick a winner, then delete this route.
        </p>

        <div className="space-y-10">
          <div>
            <h2 className="mb-4 font-mono text-sm font-bold uppercase tracking-wider text-ink-700">
              Spotlight cards — crimson / white text
            </h2>
            <div className="relative overflow-hidden rounded-xl border border-cloud-400 bg-cloud-50 p-10 shadow-card">
              <div className="text-ink-300/60">
                <BGPattern variant="grid" mask="fade-edges" />
              </div>
              <div className="relative grid gap-8 sm:grid-cols-3">
                <GlowCard glowColor="crimson">
                  <div className="flex h-full flex-col gap-3 p-2 text-cloud-50">
                    <Code2 className="size-6 text-red-400" />
                    <h3 className="font-display text-lg font-bold text-cloud-50">Fullstack</h3>
                    <p className="text-sm leading-relaxed text-cloud-100/80">
                      React, Next.js, Tailwind, Node — end to end.
                    </p>
                  </div>
                </GlowCard>
                <GlowCard glowColor="crimson">
                  <div className="flex h-full flex-col gap-3 p-2 text-cloud-50">
                    <Zap className="size-6 text-red-400" />
                    <h3 className="font-display text-lg font-bold text-cloud-50">Rapid MVP</h3>
                    <p className="text-sm leading-relaxed text-cloud-100/80">
                      Ship functional products fast with pragmatic stacks.
                    </p>
                  </div>
                </GlowCard>
                <GlowCard glowColor="crimson">
                  <div className="flex h-full flex-col gap-3 p-2 text-cloud-50">
                    <Rocket className="size-6 text-red-400" />
                    <h3 className="font-display text-lg font-bold text-cloud-50">Shipped</h3>
                    <p className="text-sm leading-relaxed text-cloud-100/80">
                      Live apps and deployed commercial sites in production.
                    </p>
                  </div>
                </GlowCard>
              </div>
            </div>
          </div>
          {tiles.map((tile) => (
            <div key={tile.label}>
              <h2 className="mb-4 font-mono text-sm font-bold uppercase tracking-wider text-ink-700">
                {tile.label}
              </h2>
              <div className="grid gap-6 sm:grid-cols-3">
                {inks.map((ink) => (
                  <div
                    key={ink.label}
                    className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-cloud-400 bg-cloud-50 shadow-card"
                  >
                    <div className={ink.className}>
                      <BGPattern variant={tile.variant} mask={tile.mask} />
                    </div>
                    <span className="rounded-md bg-cloud-50/80 px-2 py-1 font-mono text-xs uppercase tracking-wider text-ink-500">
                      {ink.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
