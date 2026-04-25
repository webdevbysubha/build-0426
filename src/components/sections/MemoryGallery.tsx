import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";

type Props = {
  images: { src: string; id: string }[];
  onPick: (index: number) => void;
};

const ROT = [-3.8, 2.6, -4.4, 3.2, -2.5, 4.1, -3.1, 2.9, -4, 3.6, -2.8, 3.9];
const LIFT = [0, 10, -6, 14, 5, -8, 12, -4, 7, -10, 9, -5];
const H_NUDGE = [0, 10, -6, 14, -8, 5, -12, 8, -4, 11, -7, 6, -9, 4, 12, -5];
const SWING_AMP = [1.1, 1.4, 0.9, 1.2, 1.35, 1, 1.25, 1.15];

/** Exact captions in order — one per polaroid by gallery index (1:1 with list below). */
const POLAROID_CAPTIONS: readonly string[] = [
  "Little moments, big smiles",
  "Still choosing you, always",
  "You feel like home",
  "Our story, still unfolding",
  "Just us, always us",
  "Love in every glance",
  "Smiles I never forget",
  "With you, everything matters",
  "Forever started with you",
  "My favorite place: you",
  "Every moment, more love",
  "We grew, we stayed",
  "You + Me = Always",
  "Love looks like this",
  "Us, in every lifetime",
  "My calm, my chaos",
  "Built on tiny moments",
  "More than just memories",
  "You make it beautiful",
  "This feels like forever",
  "Holding onto us",
  "Always better with you",
];

function polaroidCaption(index: number): string {
  return (
    POLAROID_CAPTIONS[index] ??
    `Our love keeps growing, ${index + 1}.`
  );
}

/** Default #333333; occasional soft pink accent. */
function polaroidCaptionColorClass(index: number): string {
  const accent = index % 5 === 1 || index % 6 === 4;
  return accent ? "text-[#ff6b8a]" : "text-[#333333]";
}

const FAIRY = [
  { x: 8, y: 12 },
  { x: 22, y: 8 },
  { x: 45, y: 18 },
  { x: 68, y: 10 },
  { x: 88, y: 22 },
  { x: 15, y: 38 },
  { x: 55, y: 32 },
  { x: 78, y: 42 },
  { x: 92, y: 48 },
  { x: 32, y: 55 },
  { x: 62, y: 62 },
  { x: 12, y: 72 },
  { x: 48, y: 78 },
  { x: 85, y: 68 },
  { x: 38, y: 88 },
  { x: 72, y: 92 },
];

function FairyLights() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_20%,rgba(255,77,109,0.07),transparent_55%),radial-gradient(ellipse_70%_50%_at_80%_80%,rgba(180,80,140,0.06),transparent_50%)]" />
      {FAIRY.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-rose-100/90 shadow-[0_0_10px_rgba(255,150,180,0.9),0_0_22px_rgba(255,100,140,0.45)]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: i % 3 === 0 ? 3 : 2,
            height: i % 3 === 0 ? 3 : 2,
            filter: "blur(0.5px)",
          }}
          animate={{
            opacity: [0.15, 0.85, 0.2, 0.75, 0.15],
            scale: [1, 1.35, 1, 1.2, 1],
          }}
          transition={{
            duration: 3.2 + (i % 4) * 0.45,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.11,
          }}
        />
      ))}
      <motion.div
        className="absolute -left-[20%] top-[20%] h-[55%] w-[55%] rounded-full bg-[radial-gradient(circle,rgba(255,140,170,0.12)_0%,transparent_65%)] blur-3xl"
        animate={{ opacity: [0.35, 0.6, 0.4], x: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-[15%] bottom-[10%] h-[45%] w-[45%] rounded-full bg-[radial-gradient(circle,rgba(255,100,140,0.1)_0%,transparent_62%)] blur-3xl"
        animate={{ opacity: [0.3, 0.55, 0.35], x: [0, -10, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />
    </div>
  );
}

const TRAIL_MAX = 12;
const TRAIL_THROTTLE_MS = 44;
const TRAIL_MIN_DIST = 8;

type TrailParticle = {
  id: number;
  x: number;
  y: number;
  driftX: number;
  riseY: number;
  duration: number;
  sizePx: number;
  kind: "heart" | "sparkle";
  tone: "a" | "b";
};

function GalleryLoveTrail({
  containerRef,
  disabled,
}: {
  containerRef: RefObject<HTMLElement | null>;
  disabled: boolean;
}) {
  const [particles, setParticles] = useState<TrailParticle[]>([]);
  const idSeq = useRef(0);
  const lastSpawn = useRef(0);
  const lastSpawnPos = useRef({ x: -9999, y: -9999 });

  const remove = useCallback((id: number) => {
    setParticles((p) => p.filter((x) => x.id !== id));
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || disabled) return;

    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastSpawn.current < TRAIL_THROTTLE_MS) return;

      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < -4 || y < -4 || x > r.width + 4 || y > r.height + 4) return;

      const lx = lastSpawnPos.current.x;
      const ly = lastSpawnPos.current.y;
      if (Math.hypot(x - lx, y - ly) < TRAIL_MIN_DIST) return;

      lastSpawn.current = now;
      lastSpawnPos.current = { x, y };

      const id = ++idSeq.current;
      const driftX = (Math.random() - 0.5) * 24;
      const riseY = -(10 + Math.random() * 22);
      const duration = 1.1 + Math.random() * 0.75;
      const sizePx = 9 + Math.random() * 7;
      const kind: TrailParticle["kind"] = Math.random() < 0.12 ? "sparkle" : "heart";
      const tone: TrailParticle["tone"] = Math.random() < 0.55 ? "a" : "b";

      setParticles((prev) => {
        const next: TrailParticle = {
          id,
          x,
          y,
          driftX,
          riseY,
          duration,
          sizePx,
          kind,
          tone,
        };
        return [...prev.slice(-(TRAIL_MAX - 1)), next];
      });
    };

    el.addEventListener("mousemove", onMove, { passive: true });
    return () => el.removeEventListener("mousemove", onMove);
  }, [containerRef, disabled]);

  if (disabled) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[12]" aria-hidden>
      {particles.map((p) => {
        const glow =
          p.tone === "a"
            ? "drop-shadow(0 0 4px rgba(255,77,109,0.85)) drop-shadow(0 0 10px rgba(255,77,109,0.35))"
            : "drop-shadow(0 0 4px rgba(255,133,162,0.9)) drop-shadow(0 0 10px rgba(255,133,162,0.38))";
        return (
          <motion.span
            key={p.id}
            className="absolute select-none will-change-transform"
            style={{
              left: p.x - p.sizePx * 0.42,
              top: p.y - p.sizePx * 0.45,
              fontSize: p.sizePx,
              lineHeight: 1,
              filter: glow,
            }}
            initial={{ opacity: 0.55, scale: 0.72, x: 0, y: 0 }}
            animate={{
              opacity: 0,
              scale: p.kind === "sparkle" ? 1.05 : 0.98,
              x: p.driftX,
              y: p.riseY,
            }}
            transition={{
              duration: p.duration,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            onAnimationComplete={() => remove(p.id)}
          >
            {p.kind === "heart" ? "❤️" : "✨"}
          </motion.span>
        );
      })}
    </div>
  );
}

/** Vertical cord from main rope down to clip — reads as one continuous hang. */
function PhotoClip() {
  return (
    <div className="relative z-[5] flex flex-col items-center">
      <div
        className="h-8 w-[3px] rounded-full bg-gradient-to-b from-[#ffd6e8] via-[#ff6b9d] to-[#e8487c] shadow-[0_1px_4px_rgba(120,20,60,0.28),inset_0_0_2px_rgba(255,255,255,0.35),0_0_14px_rgba(255,100,140,0.45)]"
        aria-hidden
      />
      <div
        className="relative -mt-px flex h-[18px] w-[26px] items-center justify-center rounded-t-[5px] border border-zinc-600/40 bg-gradient-to-b from-zinc-500/95 via-zinc-600/95 to-zinc-800/98 shadow-[0_2px_8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)]"
        aria-hidden
      >
        <div className="h-[6px] w-[14px] rounded-sm bg-zinc-900/55 shadow-inner" />
      </div>
    </div>
  );
}

/** One continuous clothesline-style rope — pink tones with depth + soft glow. */
function MemoryRope() {
  return (
    <div
      className="pointer-events-none absolute left-0 right-0 top-0 z-[2] h-11 overflow-visible sm:h-12"
      aria-hidden
    >
      <div className="absolute left-1/2 top-[42%] h-10 w-[min(100%,56rem)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_100%_55%_at_50%_50%,rgba(255,130,170,0.22),rgba(255,77,109,0.1)_42%,transparent_72%)] blur-md" />
      <svg
        className="relative mx-auto h-11 w-[min(100%,56rem)] drop-shadow-[0_2px_8px_rgba(255,77,109,0.35)] drop-shadow-[0_3px_10px_rgba(0,0,0,0.12)] sm:h-12"
        viewBox="0 0 1200 36"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="memoryRopeBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffc8dd" />
            <stop offset="38%" stopColor="#ff7aa3" />
            <stop offset="100%" stopColor="#e8487c" />
          </linearGradient>
          <linearGradient id="memoryRopeSheen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
            <stop offset="45%" stopColor="rgba(255,200,220,0.35)" />
            <stop offset="100%" stopColor="rgba(180,40,90,0.2)" />
          </linearGradient>
        </defs>
        <path
          d="M 0 15 C 180 22 360 10 540 17 S 900 24 1080 14 S 1200 18 1200 16"
          stroke="rgba(160, 30, 80, 0.32)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          transform="translate(0,1.2)"
        />
        <path
          d="M 0 15 C 180 22 360 10 540 17 S 900 24 1080 14 S 1200 18 1200 16"
          stroke="url(#memoryRopeBody)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 0 15 C 180 22 360 10 540 17 S 900 24 1080 14 S 1200 18 1200 16"
          stroke="url(#memoryRopeSheen)"
          strokeWidth="1.1"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity={0.85}
        />
      </svg>
    </div>
  );
}

export function MemoryGallery({ images, onPick }: Props) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const swings = useMemo(
    () =>
      images.map((_, i) => {
        const base = ROT[i % ROT.length];
        const amp = SWING_AMP[i % SWING_AMP.length];
        return { base, amp, lift: LIFT[i % LIFT.length] };
      }),
    [images]
  );

  if (images.length === 0) {
    return (
      <section id="memories" className="relative z-20 scroll-mt-28 px-6 py-28 sm:py-36">
        <p className="text-center text-rose-100/40">Add photos to the assets folder.</p>
      </section>
    );
  }

  return (
    <section
      id="memories"
      ref={sectionRef}
      className="relative z-20 scroll-mt-28 overflow-hidden px-4 py-28 sm:px-6 sm:py-36"
    >
      <GalleryLoveTrail containerRef={sectionRef} disabled={!!reduce} />
      <FairyLights />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center font-display text-4xl text-white sm:text-5xl"
        >
          Memory <span className="gradient-text">Gallery</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-4 max-w-lg text-center text-rose-100/50"
        >
          Moments on the wall — tap a polaroid to open it full screen.
        </motion.p>

        <div className="relative mt-14 sm:mt-16">
          <MemoryRope />

          <div className="relative z-[3] flex flex-wrap items-start justify-center gap-x-6 gap-y-[4.25rem] pb-8 pt-9 sm:gap-x-8 sm:gap-y-[4.75rem] sm:pt-10 md:gap-x-9">
            {images.map((img, i) => {
              const { base, amp, lift } = swings[i];
              const swingLow = base - amp;
              const swingHigh = base + amp;
              const duration = 3.8 + (i % 5) * 0.35;
              const hx = H_NUDGE[i % H_NUDGE.length];

              return (
                <motion.div
                  key={img.id}
                  className="flex flex-col items-center"
                  style={{ marginTop: lift }}
                  initial={{ opacity: 0, y: 24, x: hx }}
                  whileInView={{ opacity: 1, y: 0, x: hx }}
                  viewport={{ once: true, margin: "-8%" }}
                  transition={{
                    delay: (i % 10) * 0.04,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <motion.div
                    className="flex flex-col items-center"
                    style={{ transformOrigin: "50% 0%" }}
                    animate={
                      reduce ? { rotate: base } : { rotate: [swingLow, swingHigh, swingLow] }
                    }
                    transition={
                      reduce
                        ? undefined
                        : {
                            duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.09,
                          }
                    }
                  >
                    <PhotoClip />
                    <motion.button
                      type="button"
                      onClick={() => onPick(i)}
                      aria-label={`${polaroidCaption(i)} — open full screen`}
                      whileHover={reduce ? undefined : { scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400, damping: 22 }}
                      className="group relative mt-1 flex w-[min(42vw,11.5rem)] shrink-0 cursor-pointer flex-col rounded-sm border border-white/25 bg-[#f7f2ea] p-2 pb-3 text-left shadow-[0_14px_40px_-10px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,200,215,0.15),0_0_36px_rgba(255,100,140,0.18),inset_0_1px_0_rgba(255,255,255,0.85)] outline-none transition-shadow duration-300 hover:shadow-[0_18px_44px_-10px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,210,220,0.28),0_0_48px_rgba(255,100,140,0.28),inset_0_1px_0_rgba(255,255,255,0.9)] focus-visible:ring-2 focus-visible:ring-rose-300/50 sm:w-[12.5rem] sm:pb-3.5 md:w-[13rem]"
                    >
                      <div className="relative flex aspect-square w-full flex-shrink-0 flex-col overflow-hidden rounded-[2px] bg-neutral-900/5 ring-1 ring-black/5">
                        <div className="h-1.5 shrink-0 bg-[#f7f2ea]" aria-hidden />
                        <div className="relative min-h-0 flex-1 overflow-hidden">
                          <img
                            src={img.src}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover object-[center_20%] transition-[filter,transform] duration-300 ease-out group-hover:brightness-[1.05]"
                            loading="lazy"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10 opacity-50" />
                        </div>
                      </div>
                      <div
                        className="pointer-events-none absolute -inset-1 -z-10 rounded-md bg-rose-400/20 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
                        aria-hidden
                      />
                      <p
                        className={`mx-auto mt-2 min-h-[3.5rem] max-w-[11.75rem] px-2.5 pb-1 pt-2 text-center font-caption text-lg font-medium leading-snug tracking-[0.5px] antialiased sm:min-h-[3.75rem] sm:max-w-[12rem] sm:text-xl sm:leading-snug ${polaroidCaptionColorClass(i)}`}
                        style={{
                          textShadow: "0 1px 2px rgba(0, 0, 0, 0.1)",
                        }}
                      >
                        {polaroidCaption(i)}
                      </p>
                      <span
                        className="mx-auto mt-0.5 block h-2 w-7 rounded-full bg-gradient-to-r from-rose-200/25 via-rose-300/12 to-transparent opacity-50"
                        aria-hidden
                      />
                    </motion.button>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
