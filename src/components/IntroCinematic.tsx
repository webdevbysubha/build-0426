import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Props = {
  burst?: boolean;
};

function heartPoints(count: number, scale: number) {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    pts.push({ x: x * scale, y: y * scale });
  }
  return pts;
}

function ParticleHeart({ burst }: { burst: boolean }) {
  const reduce = useReducedMotion();
  const n = 52;
  const targets = useMemo(() => heartPoints(n, 2.35), [n]);
  const randomRef = useRef<{ x: number; y: number }[] | null>(null);
  if (!randomRef.current) {
    randomRef.current = targets.map(() => ({
      x: (Math.random() - 0.5) * 380,
      y: (Math.random() - 0.5) * 380,
    }));
  }
  const from = randomRef.current;
  const formDur = reduce ? 0.05 : 2.6;

  return (
    <motion.div
      className="pointer-events-none relative flex h-[min(50vw,260px)] w-[min(50vw,260px)] items-center justify-center sm:h-[min(42vw,300px)] sm:w-[min(42vw,300px)]"
      animate={
        burst
          ? { scale: [1, 1.12, 0.98], filter: ["brightness(1)", "brightness(1.35)", "brightness(1.1)"] }
          : { scale: [1, 1.045, 1] }
      }
      transition={
        burst
          ? { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
          : { duration: 1.35, repeat: Infinity, ease: "easeInOut" }
      }
    >
      <motion.div
        className="absolute inset-[-40%] rounded-full bg-rose-400/25 blur-3xl"
        animate={
          burst
            ? { scale: [1, 1.6, 1.15], opacity: [0.4, 0.95, 0.5] }
            : { scale: [1, 1.1, 1], opacity: [0.32, 0.48, 0.34] }
        }
        transition={
          burst
            ? { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
            : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        className="absolute inset-[-22%] rounded-full bg-gradient-to-br from-rose-200/25 to-fuchsia-950/25 blur-2xl"
        animate={burst ? { opacity: [0.5, 0.9, 0.55] } : { opacity: [0.35, 0.5, 0.38] }}
        transition={{
          duration: burst ? 0.65 : 2.8,
          repeat: burst ? 0 : Infinity,
          ease: "easeInOut",
        }}
      />

      {targets.map((t, i) => (
        <motion.span
          key={i}
          className="absolute h-[4px] w-[4px] rounded-full bg-gradient-to-br from-rose-50 to-bloom shadow-[0_0_10px_rgba(255,130,160,0.85)]"
          initial={{ x: from[i].x, y: from[i].y, opacity: 0, scale: 0.2 }}
          animate={{ x: t.x, y: t.y, opacity: [0.55, 0.92, 0.75], scale: 1 }}
          transition={{
            duration: formDur,
            delay: reduce ? 0 : i * 0.022,
            ease: [0.33, 0, 0.2, 1],
            opacity: { duration: 0.6, delay: reduce ? 0 : formDur * 0.85 + i * 0.01 },
          }}
        />
      ))}

      <motion.span
        className="relative text-[2.75rem] opacity-95 sm:text-5xl"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.92 }}
        transition={{ delay: reduce ? 0 : formDur * 0.75, duration: 0.9, ease: [0.34, 1.2, 0.64, 1] }}
        aria-hidden
      >
        <span className="drop-shadow-[0_0_28px_rgba(255,100,140,0.9)]">❤️</span>
      </motion.span>
    </motion.div>
  );
}

function LightRays() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.35]" aria-hidden>
      {[0, 55, 115].map((deg) => (
        <motion.div
          key={deg}
          className="absolute h-[200vmax] w-[200vmax] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,110,150,0.055)_38deg,transparent_76deg)]"
          style={{ rotate: deg }}
          animate={{ rotate: deg + 360 }}
          transition={{ duration: 100 + deg * 0.4, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}

function FloatingIntroHearts() {
  const seeds = [10, 26, 42, 58, 74, 18, 50, 34, 66, 82];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {seeds.map((left, i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 text-sm text-rose-300/40 sm:text-base"
          style={{ left: `${left}%` }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [0, "-100vh"],
            opacity: [0, 0.4, 0.3, 0],
            x: [0, (i % 3) * 4 - 4],
          }}
          transition={{
            duration: 15 + (i % 4),
            delay: i * 0.5,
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

type TrailDot = { id: number; x: number; y: number; t: number };

function CursorTrail() {
  const [dots, setDots] = useState<TrailDot[]>([]);
  const seq = useRef(0);
  const raf = useRef<number>(0);

  const tick = useCallback(() => {
    const now = performance.now();
    setDots((d) => d.filter((p) => now - p.t < 650));
    raf.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [tick]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      seq.current += 1;
      const t = performance.now();
      setDots((d) => [...d.slice(-16), { id: seq.current, x: e.clientX, y: e.clientY, t }]);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[12]" aria-hidden>
      {dots.map((p) => (
        <motion.span
          key={`${p.id}-${p.t}`}
          className="absolute h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-200/55 shadow-[0_0_8px_rgba(255,130,160,0.75)]"
          style={{ left: p.x, top: p.y }}
          initial={{ opacity: 0.5, scale: 1 }}
          animate={{ opacity: 0, scale: 0.15 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

export function IntroCinematic({ burst = false }: Props) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 20, damping: 22 });
  const springY = useSpring(my, { stiffness: 20, damping: 22 });
  const shiftX = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const shiftY = useTransform(springY, [-0.5, 0.5], [-11, 11]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const fogX = useTransform(shiftX, (v) => v * 0.32);
  const fogY = useTransform(shiftY, (v) => v * 0.28);
  const ambientStyle = useMotionTemplate`radial-gradient(ellipse 72% 48% at calc(50% + ${shiftX}px) calc(44% + ${shiftY}px), rgba(255,77,109,0.12), transparent 54%)`;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020006] via-[#120818] to-[#1a0822]" />

      <motion.div
        className="absolute left-1/2 top-[40%] h-[min(110vw,640px)] w-[min(110vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-rose-600/10 via-purple-950/18 to-transparent blur-[72px]"
        animate={reduce ? { opacity: 0.34 } : { opacity: [0.26, 0.44, 0.3], scale: [1, 1.05, 1] }}
        transition={{ duration: 5.2, repeat: reduce ? 0 : Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ x: fogX, y: fogY }} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_100%_82%_at_50%_88%,rgba(255,55,105,0.09),transparent_50%),radial-gradient(ellipse_60%_42%_at_12%_12%,rgba(80,25,70,0.2),transparent_48%)]"
          style={{ filter: "blur(0.5px)" }}
        />
      </motion.div>

      <motion.div className="absolute inset-0" style={{ background: ambientStyle }} />

      <LightRays />

      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,transparent_40%,rgba(3,0,10,0.55)_78%,rgba(0,0,0,0.9)_100%)]"
        aria-hidden
      />

      <div className="absolute inset-0 backdrop-blur-[1px]" aria-hidden />

      <FloatingIntroHearts />

      {[14, 34, 54, 74, 24, 48, 62, 88].map((l, i) => (
        <motion.span
          key={`sp-${i}`}
          className="absolute top-[18%] h-0.5 w-0.5 rounded-full bg-white/55 shadow-[0_0_6px_rgba(255,190,210,0.85)]"
          style={{ left: `${l}%` }}
          animate={{ opacity: [0.12, 0.8, 0.18], y: [0, 5, 0] }}
          transition={{ duration: 3.8 + i * 0.25, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
        />
      ))}

      <div className="absolute inset-0 flex items-center justify-center pt-8">
        <ParticleHeart burst={burst} />
      </div>

      {!reduce && <CursorTrail />}
    </div>
  );
}
