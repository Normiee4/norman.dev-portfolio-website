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

  const pillClass =
    tone === "dark"
      ? "border-2 border-cloud-50 bg-ink-900 text-cloud-50 shadow-pixel-sm"
      : "border-2 border-ink-900 bg-cloud-50 text-ink-800 shadow-pixel-sm";

  const headingClass =
    tone === "dark"
      ? "text-cloud-50"
      : "text-ink-900";

  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      <p className={`pixel-notch-sm inline-block px-4 py-2 font-pixel text-[10px] uppercase ${pillClass}`}>
        {eyebrow}
      </p>
      <h2
        className={`font-display text-3xl font-bold uppercase leading-tight tracking-[0.02em] sm:text-4xl ${headingClass}`}
      >
        {lead}{" "}
        {accent && <span className="text-coral-500">{accent}</span>}
      </h2>
    </div>
  );
}
