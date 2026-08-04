import { useMemo } from "react";
import { gridToPixels, type Pixel, type PxlKitData } from "@pxlkit/core";

type PxlIconProps = {
  icon: PxlKitData;
  className?: string;
};

export default function PxlIcon({ icon, className }: PxlIconProps) {
  const pixels = useMemo(() => gridToPixels(icon), [icon]);

  return (
    <svg
      viewBox={`0 0 ${icon.size} ${icon.size}`}
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      {pixels.map((p: Pixel, i: number) => (
        <rect
          key={i}
          x={p.x}
          y={p.y}
          width="1"
          height="1"
          fill="currentColor"
          fillOpacity={p.opacity ?? 1}
        />
      ))}
    </svg>
  );
}
