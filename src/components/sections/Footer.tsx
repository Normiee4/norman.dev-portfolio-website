import { footer, socials, identity } from "@/lib/content";
import SocialIcon from "@/components/pixel/SocialIcon";

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-cloud-50/20 bg-ink-900/40">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center md:px-6">
        <p className="font-pixel text-[9px] uppercase text-cloud-100">
          {footer.education}
        </p>
        <div className="flex gap-3">
          {socials.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={link.label}
              className="flex h-12 w-12 items-center justify-center border-2 border-cloud-50 text-cloud-50 transition-[transform,background-color,color] duration-150 hover:-translate-y-0.5 hover:bg-cloud-50 hover:text-ink-900"
            >
              <SocialIcon kind={link.icon} className="h-12 w-12" />
            </a>
          ))}
        </div>
        <p className="text-xs text-cloud-200">
          {footer.copyright} · {identity.location}
        </p>
      </div>
    </footer>
  );
}
