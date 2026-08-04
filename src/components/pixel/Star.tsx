import { motion } from "motion/react";

type StarProps = {
  className?: string;
  reduceMotion: boolean;
};

const twinkles = [
  { id: "a", x: 15, y: 4, w: 2, h: 2, duration: 2, delay: 0 },
  { id: "b", x: 12, y: 15, w: 2, h: 2, duration: 2.6, delay: 0.8 },
  { id: "c", x: 19, y: 11, w: 1, h: 1, duration: 1.8, delay: 1.4 },
];

export default function Star({ className, reduceMotion }: StarProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      shapeRendering="crispEdges"
    >
      <g fill="currentColor">
        <rect x="7" y="3" width="1" height="3" />
        <rect x="3" y="7" width="3" height="1" />
        <rect x="6" y="6" width="2" height="2" />
        <rect x="9" y="7" width="3" height="1" />
        <rect x="7" y="8" width="1" height="3" />
        <rect x="4" y="14" width="1" height="1" />
      </g>
      {twinkles.map((t) => (
        <motion.g
          key={t.id}
          fill="currentColor"
          animate={reduceMotion ? undefined : { opacity: [0.2, 1, 0.2] }}
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: t.duration,
                  delay: t.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <rect x={t.x} y={t.y} width={t.w} height={t.h} />
        </motion.g>
      ))}
    </svg>
  );
}
