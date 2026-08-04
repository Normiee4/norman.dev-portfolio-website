import { motion } from "motion/react";

type BirdProps = {
  className?: string;
  reduceMotion: boolean;
};

export default function Bird({ className, reduceMotion }: BirdProps) {
  return (
    <svg
      viewBox="0 0 16 8"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <g fill="currentColor">
        <rect x="2" y="4" width="3" height="1" />
        <rect x="5" y="3" width="6" height="2" />
        <rect x="11" y="3" width="2" height="1" />
        <rect x="13" y="3" width="1" height="1" />
        <rect x="7" y="5" width="2" height="1" />
      </g>
      <motion.g
        fill="currentColor"
        animate={reduceMotion ? undefined : { y: [0, 1, 0] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 0.6, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <rect x="6" y="1" width="3" height="2" />
      </motion.g>
    </svg>
  );
}
