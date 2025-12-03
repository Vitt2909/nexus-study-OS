"use client";

import { motion } from "framer-motion";

type VariantKey =
  | "primary"
  | "secondary"
  | "tertiary"
  | "quaternary"
  | "quinary"
  | "senary"
  | "septenary"
  | "octonary";

type Props = {
  variant?: VariantKey;
  className?: string;
};

const VARIANTS: Record<
  VariantKey,
  { borders: string[]; gradient: string; glow: string }
> = {
  primary: {
    borders: ["#10b981", "#06b6d4", "#334155"],
    gradient: "#10b981",
    glow: "#22d3ee",
  },
  secondary: {
    borders: ["#8b5cf6", "#d946ef", "#334155"],
    gradient: "#8b5cf6",
    glow: "#c084fc",
  },
  tertiary: {
    borders: ["#f97316", "#f59e0b", "#334155"],
    gradient: "#f97316",
    glow: "#fbbf24",
  },
  quaternary: {
    borders: ["#a855f7", "#ec4899", "#334155"],
    gradient: "#a855f7",
    glow: "#f472b6",
  },
  quinary: {
    borders: ["#ef4444", "#fb7185", "#334155"],
    gradient: "#ef4444",
    glow: "#fb7185",
  },
  senary: {
    borders: ["#2563eb", "#0ea5e9", "#334155"],
    gradient: "#2563eb",
    glow: "#38bdf8",
  },
  septenary: {
    borders: ["#6b7280", "#94a3b8", "#334155"],
    gradient: "#94a3b8",
    glow: "#cbd5e1",
  },
  octonary: {
    borders: ["#ef4444", "#fb7185", "#334155"],
    gradient: "#ef4444",
    glow: "#fb7185",
  },
};

function classNames(...parts: (string | undefined | false)[]) {
  return parts.filter(Boolean).join(" ");
}

export function BackgroundCircles({ variant = "senary", className }: Props) {
  const palette = VARIANTS[variant];
  return (
    <div className={classNames("bg-circles", className)}>
      <AnimatedGrid />
      <motion.div className="bg-circles__rings">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="bg-circles__ring"
            style={{
              borderColor: palette.borders[i],
              boxShadow: `0 0 0 1px ${palette.borders[i]} inset`,
              background: `radial-gradient(ellipse at center, ${palette.gradient}20 0%, transparent 70%)`,
            }}
            animate={{
              rotate: 360,
              scale: [1, 1.05 + i * 0.05, 1],
              opacity: [0.8, 1, 0.82],
            }}
            transition={{
              duration: 16 + i * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>
      <div
        className="bg-circles__glow"
        style={{
          background: `radial-gradient(ellipse at center, ${palette.glow}35, transparent 70%)`,
        }}
      />
    </div>
  );
}

function AnimatedGrid() {
  return (
    <motion.div
      className="bg-circles__grid"
      animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
      transition={{ duration: 38, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
    />
  );
}

export default BackgroundCircles;
