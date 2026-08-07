type SectionHeadingProps = {
  eyebrow: string;
  lead: string;
  accent?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export default function SectionHeading({
  eyebrow,
  lead,
  accent,
  align = "left",
  tone = "light",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "items-center text-center" : "items-start text-left";

  const eyebrowClass =
    tone === "dark" ? "text-red-400" : "text-red-600";

  const headingClass = tone === "dark" ? "text-cloud-50" : "text-ink-900";

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      <p className={`font-mono text-xs font-bold uppercase tracking-[0.2em] ${eyebrowClass}`}>
        {eyebrow}
      </p>
      <h2
        className={`font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${headingClass}`}
      >
        {lead}{" "}
        {accent && <span className="text-red-600">{accent}</span>}
      </h2>
    </div>
  );
}
