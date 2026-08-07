type AvatarProps = {
  className?: string;
};

export default function Avatar({ className }: AvatarProps) {
  return (
    <div
      className={`flex items-center justify-center rounded-2xl bg-ink-900 font-display font-bold text-cloud-50 ${className ?? ""}`}
      aria-hidden="true"
    >
      NB
    </div>
  );
}
