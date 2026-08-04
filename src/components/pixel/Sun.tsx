type SunProps = {
  className?: string;
};

export default function Sun({ className }: SunProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <g fill="currentColor">
        <rect x="15" y="0" width="2" height="4" />
        <rect x="28" y="15" width="4" height="2" />
        <rect x="15" y="28" width="2" height="4" />
        <rect x="0" y="15" width="4" height="2" />
        <rect x="18" y="8" width="2" height="2" />
        <rect x="20" y="6" width="2" height="2" />
        <rect x="22" y="4" width="2" height="2" />
        <rect x="24" y="2" width="2" height="2" />
        <rect x="26" y="0" width="2" height="2" />
        <rect x="10" y="10" width="2" height="2" />
        <rect x="8" y="8" width="2" height="2" />
        <rect x="6" y="6" width="2" height="2" />
        <rect x="4" y="4" width="2" height="2" />
        <rect x="2" y="2" width="2" height="2" />
        <rect x="20" y="20" width="2" height="2" />
        <rect x="22" y="22" width="2" height="2" />
        <rect x="24" y="24" width="2" height="2" />
        <rect x="26" y="26" width="2" height="2" />
        <rect x="28" y="28" width="2" height="2" />
        <rect x="12" y="22" width="2" height="2" />
        <rect x="10" y="24" width="2" height="2" />
        <rect x="8" y="26" width="2" height="2" />
        <rect x="6" y="28" width="2" height="2" />
        <rect x="4" y="30" width="2" height="2" />
      </g>
      <g fill="currentColor">
        <rect x="13" y="8" width="6" height="1" />
        <rect x="12" y="9" width="8" height="1" />
        <rect x="11" y="10" width="10" height="1" />
        <rect x="10" y="11" width="12" height="1" />
        <rect x="9" y="12" width="14" height="1" />
        <rect x="9" y="13" width="14" height="1" />
        <rect x="8" y="14" width="16" height="1" />
        <rect x="8" y="15" width="16" height="1" />
        <rect x="8" y="16" width="16" height="1" />
        <rect x="8" y="17" width="16" height="1" />
        <rect x="9" y="18" width="14" height="1" />
        <rect x="9" y="19" width="14" height="1" />
        <rect x="10" y="20" width="12" height="1" />
        <rect x="11" y="21" width="10" height="1" />
        <rect x="12" y="22" width="8" height="1" />
        <rect x="13" y="23" width="6" height="1" />
      </g>
      <g fill="var(--color-cloud-50)">
        <rect x="13" y="10" width="3" height="1" />
        <rect x="14" y="11" width="2" height="1" />
      </g>
    </svg>
  );
}
