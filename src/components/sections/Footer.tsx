import { footer, socials, identity } from "@/lib/content";
import SocialIcon from "@/components/pixel/SocialIcon";

export default function Footer() {
  return (
    <footer className="border-t border-cloud-800 bg-ink-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center md:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-cloud-300">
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
              className="flex h-10 w-10 items-center justify-center rounded-lg text-cloud-300 transition-[background-color,color] duration-150 hover:bg-cloud-50 hover:text-ink-900"
            >
              <SocialIcon kind={link.icon} className="h-5 w-5" />
            </a>
          ))}
        </div>
        <p className="text-xs text-cloud-500">
          {footer.copyright} · {identity.location}
        </p>
      </div>
    </footer>
  );
}
