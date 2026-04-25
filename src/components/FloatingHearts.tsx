import { motion } from "framer-motion";
import { useMemo } from "react";

const PINKS = ["#ff4d6d", "#ff85a2", "#ff758f", "#ff9eb5"] as const;

type Props = {
  count?: number;
  scope?: "local" | "viewport";
  className?: string;
};

export function FloatingHearts({ count = 18, scope = "viewport", className = "" }: Props) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 10 + Math.random() * 12,
        scale: 0.42 + Math.random() * 0.55,
        color: PINKS[i % PINKS.length],
      })),
    [count]
  );

  const positionClass =
    scope === "local"
      ? "pointer-events-none absolute inset-0 overflow-hidden"
      : "pointer-events-none fixed inset-0 overflow-hidden";

  const opacityClass = scope === "local" ? "opacity-45" : "opacity-[0.28]";

  return (
    <div className={`${positionClass} ${opacityClass} ${className}`.trim()} aria-hidden>
      {items.map((h) => (
        <motion.span
          key={h.id}
          className="absolute select-none text-sm font-light sm:text-base"
          style={{
            left: `${h.x}%`,
            bottom: "-5%",
            scale: h.scale,
            color: h.color,
            textShadow: `0 0 12px ${h.color}, 0 0 26px rgba(255, 100, 140, 0.5), 0 0 44px rgba(255, 182, 206, 0.2)`,
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [0, "-120vh"],
            opacity: [0, 0.78, 0.5, 0],
            x: [0, (Math.random() - 0.5) * 36],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}
