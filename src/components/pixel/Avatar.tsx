type AvatarProps = {
  className?: string;
};

export default function Avatar({ className }: AvatarProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <g fill="var(--color-ink-700)">
        <rect x="2" y="0" width="12" height="2" />
        <rect x="2" y="2" width="2" height="2" />
        <rect x="12" y="2" width="2" height="2" />
      </g>
      <g fill="var(--color-gold-200)">
        <rect x="3" y="4" width="10" height="7" />
      </g>
      <g fill="var(--color-ink-900)">
        <rect x="5" y="6" width="2" height="2" />
        <rect x="9" y="6" width="2" height="2" />
        <rect x="6" y="9" width="4" height="1" />
      </g>
      <g fill="var(--color-coral-200)">
        <rect x="3" y="8" width="1" height="1" />
        <rect x="12" y="8" width="1" height="1" />
      </g>
      <g fill="var(--color-gold-200)">
        <rect x="6" y="11" width="4" height="2" />
      </g>
      <g fill="var(--color-coral-300)">
        <rect x="5" y="12" width="6" height="1" />
      </g>
      <g fill="var(--color-coral-400)">
        <rect x="3" y="13" width="10" height="3" />
      </g>
    </svg>
  );
}
