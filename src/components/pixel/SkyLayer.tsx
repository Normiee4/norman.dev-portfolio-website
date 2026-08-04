"use client";

import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import Cloud from "@/components/pixel/Cloud";
import Sun from "@/components/pixel/Sun";
import Moon from "@/components/pixel/Moon";
import Bird from "@/components/pixel/Bird";
import Star from "@/components/pixel/Star";

const DAY = [0, 0.2, 0.5, 0.75, 1];

const SKY_TOP = [
  "#8fc9e8", // dawn     sky-300 (cool blue)
  "#b8ddf0", // morning  sky-200
  "#dceef7", // noon     sky-100 (pale blue)
  "#ffe08f", // afternoon gold-200 (warm gold)
  "#1e2e40", // night    ink-700
];

const SKY_MID = [
  "#fff0c2", // dawn     gold-100 (warm cream)
  "#dceef7", // morning  sky-100
  "#b8ddf0", // noon     sky-200
  "#ffdcd0", // afternoon coral-100 (warm peach)
  "#141f2c", // night    ink-800
];

const SKY_BOTTOM = [
  "#ffdcd0", // dawn     coral-100 (warm peach)
  "#f0f8fc", // morning  sky-50 (pale blue-white)
  "#6bb6de", // noon     sky-400 (blue)
  "#8fc9e8", // afternoon sky-300 (cool blue)
  "#0b121a", // night    ink-900
];

const SUN_COLORS = [
  "#ff9075", // dawn   coral-300
  "#ffbd33", // morning gold-400
  "#ffbd33", // noon    gold-400
  "#ff6f4d", // afternoon coral-400
  "#ff6f4d", // night   (fading out)
];

const SUN_TOP = ["12%", "8%", "5%", "42%", "50%"];
const SUN_OPACITY = [1, 1, 1, 0.3, 0];
const MOON_TOP = ["16%", "14%", "12%", "8%", "7%"];
const MOON_LEFT = ["26%", "22%", "18%", "12%", "8%"];
const MOON_OPACITY = [0, 0, 0, 0.3, 1];

const BIRDS_OPACITY = [1, 1, 1, 1, 0];
const STARS_OPACITY = [0, 0, 0, 0.3, 1];

const CLOUD_PARALLAX = { far: -16, mid: -40, near: -70 };

type CloudSpec = {
  top: string;
  left: string;
  scale: number;
  opacity: number;
  color: string;
};

const farClouds: CloudSpec[] = [
  { top: "12%", left: "4%", scale: 0.6, opacity: 0.5, color: "var(--color-cloud-500)" },
  { top: "30%", left: "24%", scale: 0.7, opacity: 0.55, color: "var(--color-cloud-500)" },
  { top: "8%", left: "48%", scale: 0.5, opacity: 0.45, color: "var(--color-cloud-400)" },
  { top: "22%", left: "70%", scale: 0.65, opacity: 0.5, color: "var(--color-cloud-500)" },
  { top: "40%", left: "88%", scale: 0.6, opacity: 0.45, color: "var(--color-cloud-400)" },
];

const midClouds: CloudSpec[] = [
  { top: "20%", left: "12%", scale: 1, opacity: 0.7, color: "var(--color-cloud-300)" },
  { top: "8%", left: "34%", scale: 0.9, opacity: 0.65, color: "var(--color-cloud-300)" },
  { top: "28%", left: "58%", scale: 1.05, opacity: 0.7, color: "var(--color-cloud-400)" },
  { top: "12%", left: "82%", scale: 0.95, opacity: 0.65, color: "var(--color-cloud-300)" },
];

const nearClouds: CloudSpec[] = [
  { top: "38%", left: "6%", scale: 1.4, opacity: 0.85, color: "var(--color-cloud-100)" },
  { top: "16%", left: "48%", scale: 1.5, opacity: 0.85, color: "var(--color-cloud-100)" },
  { top: "44%", left: "76%", scale: 1.3, opacity: 0.8, color: "var(--color-cloud-100)" },
];

type BirdSpec = {
  top: string;
  left: string;
  scale: number;
  color: string;
};

const birds: BirdSpec[] = [
  { top: "20%", left: "8%", scale: 1, color: "var(--color-ink-600)" },
  { top: "7%", left: "36%", scale: 0.7, color: "var(--color-ink-500)" },
  { top: "30%", left: "64%", scale: 1.2, color: "var(--color-ink-600)" },
  { top: "12%", left: "88%", scale: 0.8, color: "var(--color-ink-500)" },
];

type StarSpec = {
  top: string;
  left: string;
  scale: number;
  color: string;
};

const starField: StarSpec[] = [
  { top: "6%", left: "6%", scale: 1, color: "var(--color-cloud-100)" },
  { top: "18%", left: "14%", scale: 0.6, color: "var(--color-gold-200)" },
  { top: "5%", left: "30%", scale: 0.8, color: "var(--color-cloud-100)" },
  { top: "24%", left: "26%", scale: 1, color: "var(--color-cloud-100)" },
  { top: "10%", left: "44%", scale: 0.6, color: "var(--color-gold-200)" },
  { top: "28%", left: "50%", scale: 0.8, color: "var(--color-cloud-100)" },
  { top: "4%", left: "62%", scale: 1, color: "var(--color-cloud-100)" },
  { top: "20%", left: "70%", scale: 0.6, color: "var(--color-gold-200)" },
  { top: "8%", left: "82%", scale: 0.8, color: "var(--color-cloud-100)" },
  { top: "30%", left: "90%", scale: 0.6, color: "var(--color-cloud-100)" },
  { top: "40%", left: "16%", scale: 0.5, color: "var(--color-gold-200)" },
  { top: "46%", left: "58%", scale: 0.5, color: "var(--color-cloud-100)" },
];

function DriftRow({
  clouds,
  duration,
  className,
  reduceMotion,
  y,
  size = "h-8 w-12",
}: {
  clouds: CloudSpec[];
  duration: number;
  className?: string;
  reduceMotion: boolean;
  y: number | MotionValue<number>;
  size?: string;
}) {
  return (
    <motion.div
      className={`absolute h-full ${className ?? ""}`}
      style={{ width: "200%", y }}
      animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
      transition={
        reduceMotion ? undefined : { duration, repeat: Infinity, ease: "linear" }
      }
    >
      {clouds.map((c, i) => (
        <div
          key={`a-${i}`}
          className="absolute"
          style={{
            top: c.top,
            left: c.left,
            opacity: c.opacity,
            color: c.color,
            transform: `scale(${c.scale})`,
            transformOrigin: "top left",
          }}
        >
          <Cloud className={size} />
        </div>
      ))}
      {clouds.map((c, i) => (
        <div
          key={`b-${i}`}
          className="absolute"
          style={{
            top: c.top,
            left: `calc(${c.left} + 100%)`,
            opacity: c.opacity,
            color: c.color,
            transform: `scale(${c.scale})`,
            transformOrigin: "top left",
          }}
        >
          <Cloud className={size} />
        </div>
      ))}
    </motion.div>
  );
}

function BirdDriftRow({
  birds,
  duration,
  reduceMotion,
  opacity,
}: {
  birds: BirdSpec[];
  duration: number;
  reduceMotion: boolean;
  opacity: number | MotionValue<number>;
}) {
  return (
    <motion.div
      className="absolute top-0 h-full"
      style={{ width: "200%", opacity }}
      animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
      transition={
        reduceMotion ? undefined : { duration, repeat: Infinity, ease: "linear" }
      }
    >
      {birds.map((b, i) => (
        <div
          key={`a-${i}`}
          className="absolute"
          style={{
            top: b.top,
            left: b.left,
            color: b.color,
            transform: `scale(${b.scale})`,
            transformOrigin: "top left",
          }}
        >
          <Bird className="h-4 w-8" reduceMotion={reduceMotion} />
        </div>
      ))}
      {birds.map((b, i) => (
        <div
          key={`b-${i}`}
          className="absolute"
          style={{
            top: b.top,
            left: `calc(${b.left} + 100%)`,
            color: b.color,
            transform: `scale(${b.scale})`,
            transformOrigin: "top left",
          }}
        >
          <Bird className="h-4 w-8" reduceMotion={reduceMotion} />
        </div>
      ))}
    </motion.div>
  );
}

export default function SkyLayer() {
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();

  const topColor = useTransform(scrollYProgress, DAY, SKY_TOP);
  const midColor = useTransform(scrollYProgress, DAY, SKY_MID);
  const bottomColor = useTransform(scrollYProgress, DAY, SKY_BOTTOM);
  const background = useMotionTemplate`linear-gradient(to bottom, ${topColor}, ${midColor}, ${bottomColor})`;

  const sunTop = useTransform(scrollYProgress, DAY, SUN_TOP);
  const sunColor = useTransform(scrollYProgress, DAY, SUN_COLORS);
  const sunOpacity = useTransform(scrollYProgress, DAY, SUN_OPACITY);
  const moonTop = useTransform(scrollYProgress, DAY, MOON_TOP);
  const moonLeft = useTransform(scrollYProgress, DAY, MOON_LEFT);
  const moonOpacity = useTransform(scrollYProgress, DAY, MOON_OPACITY);
  const starsOpacity = useTransform(scrollYProgress, DAY, STARS_OPACITY);
  const birdsOpacity = useTransform(scrollYProgress, DAY, BIRDS_OPACITY);

  const farY = useTransform(scrollYProgress, [0, 1], [0, CLOUD_PARALLAX.far]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, CLOUD_PARALLAX.mid]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, CLOUD_PARALLAX.near]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        className="absolute inset-0"
        style={
          reduceMotion
            ? {
                background:
                  "linear-gradient(to bottom, var(--color-sky-200), var(--color-sky-300), var(--color-sky-400))",
              }
            : { background }
        }
      />

      <motion.div
        className="absolute inset-0"
        style={reduceMotion ? { opacity: 0 } : { opacity: starsOpacity }}
      >
        {starField.map((s, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              top: s.top,
              left: s.left,
              color: s.color,
              transform: `scale(${s.scale})`,
              transformOrigin: "top left",
            }}
          >
            <Star className="h-4 w-4" reduceMotion={reduceMotion} />
          </div>
        ))}
      </motion.div>

      <motion.div
        className="absolute right-[8%] text-gold-400"
        style={
          reduceMotion
            ? { top: "7%", opacity: 1, color: "var(--color-gold-500)" }
            : { top: sunTop, opacity: sunOpacity, color: sunColor }
        }
      >
        <Sun className="h-10 w-10" />
      </motion.div>

      <motion.div
        className="absolute"
        style={
          reduceMotion
            ? { top: "7%", left: "8%", opacity: 0 }
            : { top: moonTop, left: moonLeft, opacity: moonOpacity }
        }
      >
        <Moon className="h-9 w-9" />
      </motion.div>

      <BirdDriftRow
        birds={birds}
        duration={80}
        reduceMotion={reduceMotion}
        opacity={reduceMotion ? 1 : birdsOpacity}
      />

      <DriftRow
        clouds={farClouds}
        duration={140}
        reduceMotion={reduceMotion}
        y={reduceMotion ? 0 : farY}
        className="top-0"
      />
      <DriftRow
        clouds={midClouds}
        duration={90}
        reduceMotion={reduceMotion}
        y={reduceMotion ? 0 : midY}
        className="top-0"
      />
      <DriftRow
        clouds={nearClouds}
        duration={55}
        reduceMotion={reduceMotion}
        y={reduceMotion ? 0 : nearY}
        className="top-0"
        size="h-10 w-[60px]"
      />
    </div>
  );
}
