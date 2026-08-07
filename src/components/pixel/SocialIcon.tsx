import { Mail, SquareUser, Music2 } from "lucide-react";
import type { SocialIconKind } from "@/lib/content";

const icons = {
  envelope: Mail,
  linkedin: SquareUser,
  tiktok: Music2,
} as const;

type SocialIconProps = {
  kind: SocialIconKind;
  className?: string;
};

export default function SocialIcon({ kind, className }: SocialIconProps) {
  const Icon = icons[kind];
  return <Icon className={className} aria-hidden="true" />;
}
