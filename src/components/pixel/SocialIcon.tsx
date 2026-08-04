import type { PxlKitData } from "@pxlkit/core";
import { Message, UserGroup, Hashtag } from "@pxlkit/social";
import type { SocialIconKind } from "@/lib/content";
import PxlIcon from "./PxlIcon";

const icons: Record<SocialIconKind, PxlKitData> = {
  envelope: Message,
  linkedin: UserGroup,
  tiktok: Hashtag,
};

type SocialIconProps = {
  kind: SocialIconKind;
  className?: string;
};

export default function SocialIcon({ kind, className }: SocialIconProps) {
  return <PxlIcon icon={icons[kind]} className={className} />;
}
