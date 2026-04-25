import { motion } from "framer-motion";
import { useMemo } from "react";

const PINK = ["#ff4d6d", "#ff85a2", "#ff758f", "#ff9eb5"] as const;

export function HeartBurst({ active }: { active: boolean }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => {
        const angle = (i / 48) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 120 + Math.random() * 180;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          delay: Math.random() * 0.15,
          rot: Math.random() * 360,
          s: 0.6 + Math.random() * 1,
          color: PINK[i % PINK.length],
        };
      }),
    []
  );

  if (!active) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
      aria-hidden
    >
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute text-2xl"
          style={{
            color: p.color,
            textShadow: `0 0 14px ${p.color}, 0 0 28px rgba(255, 133, 162, 0.45)`,
          }}
          initial={{ opacity: 0, scale: 0, x: 0, y: 0, rotate: 0 }}
          animate={{
            opacity: [0, 1, 0.9, 0],
            scale: [0, p.s, p.s * 0.9, 0.4],
            x: p.x,
            y: p.y,
            rotate: p.rot,
          }}
          transition={{ duration: 2.4, delay: p.delay, ease: "easeOut" }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}
