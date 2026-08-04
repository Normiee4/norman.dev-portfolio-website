type MoonProps = {
  className?: string;
};

export default function Moon({ className }: MoonProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <g fill="var(--color-cloud-100)">
        <rect x="9" y="5" width="6" height="1" />
        <rect x="8" y="6" width="8" height="1" />
        <rect x="7" y="7" width="10" height="1" />
        <rect x="6" y="8" width="12" height="1" />
        <rect x="6" y="9" width="12" height="1" />
        <rect x="5" y="10" width="14" height="1" />
        <rect x="5" y="11" width="14" height="1" />
        <rect x="5" y="12" width="14" height="1" />
        <rect x="5" y="13" width="14" height="1" />
        <rect x="5" y="14" width="14" height="1" />
        <rect x="6" y="15" width="12" height="1" />
        <rect x="6" y="16" width="12" height="1" />
        <rect x="7" y="17" width="10" height="1" />
        <rect x="8" y="18" width="8" height="1" />
        <rect x="9" y="19" width="6" height="1" />
      </g>
      <g fill="var(--color-ink-300)" opacity="0.55">
        <rect x="13" y="5" width="2" height="1" />
        <rect x="14" y="6" width="2" height="1" />
        <rect x="14" y="7" width="3" height="1" />
        <rect x="15" y="8" width="3" height="1" />
        <rect x="15" y="9" width="3" height="1" />
        <rect x="16" y="10" width="3" height="1" />
        <rect x="16" y="11" width="3" height="1" />
        <rect x="16" y="12" width="3" height="1" />
        <rect x="16" y="13" width="3" height="1" />
        <rect x="16" y="14" width="3" height="1" />
        <rect x="15" y="15" width="3" height="1" />
        <rect x="15" y="16" width="3" height="1" />
        <rect x="14" y="17" width="3" height="1" />
        <rect x="14" y="18" width="2" height="1" />
        <rect x="13" y="19" width="2" height="1" />
      </g>
      <g fill="var(--color-ink-300)">
        <rect x="8" y="9" width="2" height="2" opacity="0.7" />
        <rect x="8" y="14" width="2" height="2" opacity="0.6" />
        <rect x="11" y="12" width="2" height="2" opacity="0.5" />
      </g>
    </svg>
  );
}
