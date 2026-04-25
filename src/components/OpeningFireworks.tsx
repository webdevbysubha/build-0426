import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

type Props = {
  /** Called after the sequence ends so the parent can unmount (cleanup). */
  onComplete?: () => void;
};

const PINK = "#ff6b8a";
const GOLD = "#ffd166";
const WARM = "rgba(255, 248, 252, 0.92)";

const PALETTE = [PINK, GOLD, WARM];

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  born: number;
  color: string;
  r: number;
  spark: boolean;
};

type Burst = { atMs: number; cx: number; cy: number; count: number };

/** 4 bursts from edges, aimed into upper / side field (away from dense hero copy). */
const BURSTS: Burst[] = [
  { atMs: 60, cx: 0.14, cy: 0.14, count: 38 },
  { atMs: 280, cx: 0.86, cy: 0.12, count: 36 },
  { atMs: 520, cx: 0.08, cy: 0.36, count: 34 },
  { atMs: 760, cx: 0.92, cy: 0.34, count: 34 },
];

const TOTAL_MS = 2800;
const PARTICLE_TTL_MS = 1650;
const GLOBAL_FADE_START_MS = 2050;

function spawnBurst(cx: number, cy: number, count: number, now: number, out: Particle[]) {
  for (let i = 0; i < count; i++) {
    const base = (Math.PI * 2 * i) / count;
    const a = base + (Math.random() - 0.5) * 0.55;
    const sp = 2.1 + Math.random() * 3.4;
    out.push({
      x: cx,
      y: cy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 0.45,
      born: now,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)]!,
      r: 0.9 + Math.random() * 1.5,
      spark: false,
    });
  }
  for (let i = 0; i < 16; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 0.7 + Math.random() * 2.1;
    out.push({
      x: cx,
      y: cy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      born: now,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)]!,
      r: 0.3 + Math.random() * 0.55,
      spark: true,
    });
  }
}

export function OpeningFireworks({ onComplete }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      onComplete?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = window.innerWidth;
    let H = window.innerHeight;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: Particle[] = [];
    const spawned = new Set<number>();
    const t0 = performance.now();
    let raf = 0;

    const step = (now: number) => {
      const t = now - t0;

      if (t > TOTAL_MS) {
        window.removeEventListener("resize", resize);
        cancelAnimationFrame(raf);
        onComplete?.();
        return;
      }

      for (let i = 0; i < BURSTS.length; i++) {
        const b = BURSTS[i]!;
        if (t >= b.atMs && !spawned.has(i)) {
          spawned.add(i);
          spawnBurst(b.cx * W, b.cy * H, b.count, now, particles);
        }
      }

      const globalFade =
        t < GLOBAL_FADE_START_MS ? 1 : Math.max(0, 1 - (t - GLOBAL_FADE_START_MS) / (TOTAL_MS - GLOBAL_FADE_START_MS));

      ctx.fillStyle = "rgba(3, 0, 10, 0.16)";
      ctx.fillRect(0, 0, W, H);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]!;
        const age = now - p.born;
        if (age > PARTICLE_TTL_MS) {
          particles.splice(i, 1);
          continue;
        }
        p.vy += p.spark ? 0.055 : 0.078;
        p.vx *= 0.992;
        p.vy *= 0.992;
        p.x += p.vx;
        p.y += p.vy;

        const life = 1 - age / PARTICLE_TTL_MS;
        const a = Math.min(1, life * 0.95 * globalFade) * (p.spark ? 0.75 : 1);

        ctx.save();
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.shadowBlur = p.spark ? 4 : 10;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, [reduceMotion, onComplete]);

  if (reduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[6]"
      aria-hidden
    />
  );
}
