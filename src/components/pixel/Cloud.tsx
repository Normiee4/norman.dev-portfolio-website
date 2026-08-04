type CloudProps = {
  className?: string;
};

export default function Cloud({ className }: CloudProps) {
  return (
    <svg
      viewBox="0 0 48 32"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <g fill="currentColor">
        <rect x="28" y="4" width="12" height="4" />
        <rect x="24" y="8" width="16" height="4" />
        <rect x="16" y="12" width="28" height="4" />
        <rect x="8" y="16" width="36" height="4" />
        <rect x="4" y="20" width="40" height="4" />
        <rect x="8" y="24" width="32" height="4" />
      </g>
      <g fill="var(--color-cloud-50)">
        <rect x="28" y="4" width="12" height="2" />
        <rect x="16" y="12" width="28" height="2" />
        <rect x="4" y="20" width="40" height="2" />
      </g>
      <g fill="var(--color-ink-200)">
        <rect x="8" y="26" width="32" height="2" />
      </g>
    </svg>
  );
}
