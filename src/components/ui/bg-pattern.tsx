"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type BGPatternVariant =
  | "grid"
  | "dots"
  | "diagonal-stripes"
  | "horizontal-lines"
  | "vertical-lines"
  | "checkerboard";

export type BGPatternMask =
  | "none"
  | "fade"
  | "fade-edges"
  | "fade-center"
  | "fade-y"
  | "fade-x"
  | "fade-top"
  | "fade-bottom"
  | "fade-right"
  | "fade-left";

interface BGPatternProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BGPatternVariant;
  mask?: BGPatternMask;
  className?: string;
}

const patterns: Record<BGPatternVariant, { image: string; size: string }> = {
  grid: {
    image:
      "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
    size: "40px 40px",
  },
  dots: {
    image: "radial-gradient(circle, currentColor 1.25px, transparent 1.25px)",
    size: "16px 16px",
  },
  "diagonal-stripes": {
    image: "repeating-linear-gradient(45deg, currentColor 0 2px, transparent 2px 14px)",
    size: "auto",
  },
  "horizontal-lines": {
    image: "repeating-linear-gradient(to bottom, currentColor 0 2px, transparent 2px 14px)",
    size: "auto",
  },
  "vertical-lines": {
    image: "repeating-linear-gradient(to right, currentColor 0 2px, transparent 2px 14px)",
    size: "auto",
  },
  checkerboard: {
    image:
      "conic-gradient(currentColor 25%, transparent 0deg 50%, currentColor 0deg 75%, transparent 0deg)",
    size: "32px 32px",
  },
};

const masks: Record<BGPatternMask, string> = {
  none: "",
  fade: "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
  "fade-edges": "radial-gradient(ellipse 65% 55% at 50% 50%, black 25%, transparent 100%)",
  "fade-center": "radial-gradient(ellipse 35% 35% at 50% 50%, black 0%, transparent 100%)",
  "fade-y": "linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)",
  "fade-x": "linear-gradient(to right, transparent 0%, black 30%, black 70%, transparent 100%)",
  "fade-top": "linear-gradient(to bottom, black 0%, transparent 100%)",
  "fade-bottom": "linear-gradient(to top, black 0%, transparent 100%)",
  "fade-right": "linear-gradient(to left, black 0%, transparent 100%)",
  "fade-left": "linear-gradient(to right, black 0%, transparent 100%)",
};

export function BGPattern({
  variant = "grid",
  mask = "none",
  className,
  style,
  ...props
}: BGPatternProps) {
  const { image, size } = patterns[variant];
  const maskImage = masks[mask];

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      style={{
        backgroundImage: image,
        backgroundSize: size,
        backgroundRepeat: "repeat",
        WebkitMaskImage: maskImage || undefined,
        maskImage: maskImage || undefined,
        ...style,
      }}
      {...props}
    />
  );
}
