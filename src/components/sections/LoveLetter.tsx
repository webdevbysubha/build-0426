import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";

/**
 * Bengali love letter — wording preserved exactly as provided (line breaks = reveal steps).
 */
const BENGALI_LETTER_RAW = `❤️  

শুরুটা কীভাবে লিখবো বুঝতে পারছি না… ✍️  
কারণ তোমাকে নিয়ে যত কথা, সবই যেন অল্প হয়ে যায়। 💭  

এই ৪ বছর...সময়ের হিসেবে হয়তো খুব বড় কিছু না, ⏳  
কিন্তু আমার জীবনের সবচেয়ে সুন্দর, সবচেয়ে মিষ্টি সময়গুলো কেটেছে তোমার সাথেই।  

তোমার সাথে কাটানো ছোট ছোট মুহূর্তগুলোই আজ আমার সবচেয়ে বড় সুখ। 🌸  
কখনও হেসেছি 😊, কখনও অভিমান করেছি 💔,  
তবুও দিন শেষে বুঝেছি, তুমি আছো বলেই সবকিছু এতটা সুন্দর। ✨  

তুমি আমার কাছে শুধু একটা মানুষ না…  
তুমি আমার শান্তি 🕊️, আমার অভ্যাস,  
আর সেই জায়গাটা, যেখানেই আমি সবসময় ফিরে আসতে চাই। 🏡❤️  

সবকিছু হয়তো সবসময় পারফেক্ট ছিল না,  
কিন্তু আমাদের "আমরা" টা সবসময় সত্যি ছিল। 💞  

আমি জানি না ভবিষ্যতে কী আছে, 🔮  
কিন্তু একটা জিনিস নিশ্চিত...
আমি প্রতিদিন, প্রতিটা মুহূর্তে তোমাকেই আবার বেছে নেবো। ❤️  

ধন্যবাদ আমার জীবনে আসার জন্য, 🙏  
এতটা ভালোবাসা দেওয়ার জন্য,  
আর আমাকে এতটা নিজের করে নেওয়ার জন্য। 💕  

শেষে শুধু একটা কথা -  
তুমি থাকলে, সবকিছুই ঠিক লাগে। 🌼  

Forever yours ❤️  
Subha`;

function letterLinesFromRaw(raw: string): (string | "__GAP__")[] {
  return raw.split(/\r?\n/).map((line) => (line === "" ? "__GAP__" : line));
}

const REVEAL_DURATION = 1.45;
const STAGGER = 0.45;
const EASE_IN_OUT = [0.42, 0, 0.58, 1] as const;

/** Body line reveals start after the English title has appeared. */
const HEADING_DURATION = 0.95;
const BODY_REVEAL_START = 0.78;

const clipHidden = { clipPath: "inset(0 100% 0 0)", opacity: 0.12, y: 10 };
const clipShown = { clipPath: "inset(0 0% 0 0)", opacity: 1, y: 0 };

function LtrRevealLine({
  delayIndex,
  baseDelay = 0,
  inView,
  reduceMotion,
  className,
  children,
  sheen = false,
}: {
  delayIndex: number;
  /** Seconds before this line’s stagger begins (heading lead-in). */
  baseDelay?: number;
  inView: boolean;
  reduceMotion: boolean | null;
  className?: string;
  children: ReactNode;
  sheen?: boolean;
}) {
  const delay = reduceMotion
    ? baseDelay + Math.min(delayIndex * 0.05, 0.35)
    : baseDelay + delayIndex * STAGGER;

  if (reduceMotion) {
    return (
      <motion.p
        className={className}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{
          duration: 0.4,
          delay: baseDelay + Math.min(delayIndex * 0.05, 0.35),
          ease: EASE_IN_OUT,
        }}
      >
        {children}
      </motion.p>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-full overflow-hidden text-center">
      <motion.p
        className={className}
        initial={clipHidden}
        animate={inView ? clipShown : clipHidden}
        transition={{ duration: REVEAL_DURATION, delay, ease: EASE_IN_OUT }}
        style={{ willChange: "clip-path, transform" }}
      >
        {children}
      </motion.p>
      {sheen ? (
        <motion.div
          className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
          aria-hidden
        >
          <motion.div
            className="absolute top-[10%] h-[80%] w-[26%] max-w-[9rem] rounded-full bg-gradient-to-r from-transparent via-rose-50/25 to-transparent blur-[1px]"
            initial={{ x: "-35%", opacity: 0 }}
            animate={
              inView
                ? {
                    x: ["-22%", "48%", "235%"],
                    opacity: [0, 0.2, 0],
                  }
                : { x: "-35%", opacity: 0 }
            }
            transition={{
              duration: 1.2,
              delay: delay + 0.18,
              ease: "easeInOut",
              times: [0, 0.42, 1],
            }}
          />
        </motion.div>
      ) : null}
    </div>
  );
}

const COL_PINK = "#ff6b8a";
const COL_GOLD = "#ffd166";
const COL_WHITE = "rgba(255,255,255,0.78)";

type BlessKind = "star" | "heart" | "dot";

const BLESSING_PARTICLES: {
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  kind: BlessKind;
  color: "pink" | "gold" | "white";
}[] = [
  { left: 6, top: 18, size: 7, duration: 24, delay: 0, drift: 10, kind: "star", color: "pink" },
  { left: 14, top: 62, size: 5, duration: 28, delay: 1.2, drift: -8, kind: "dot", color: "white" },
  { left: 22, top: 38, size: 6, duration: 26, delay: 0.4, drift: 12, kind: "star", color: "gold" },
  { left: 31, top: 76, size: 8, duration: 22, delay: 2.1, drift: -6, kind: "heart", color: "pink" },
  { left: 38, top: 12, size: 5, duration: 30, delay: 0.8, drift: 7, kind: "dot", color: "gold" },
  { left: 47, top: 48, size: 7, duration: 25, delay: 1.6, drift: -11, kind: "star", color: "white" },
  { left: 54, top: 82, size: 6, duration: 27, delay: 0.2, drift: 9, kind: "star", color: "pink" },
  { left: 61, top: 28, size: 5, duration: 29, delay: 2.8, drift: -7, kind: "dot", color: "white" },
  { left: 68, top: 58, size: 7, duration: 23, delay: 1.0, drift: 8, kind: "star", color: "gold" },
  { left: 76, top: 14, size: 6, duration: 26, delay: 3.2, drift: -9, kind: "heart", color: "pink" },
  { left: 84, top: 44, size: 5, duration: 31, delay: 0.6, drift: 6, kind: "dot", color: "gold" },
  { left: 91, top: 70, size: 8, duration: 24, delay: 1.9, drift: -10, kind: "star", color: "white" },
  { left: 11, top: 88, size: 5, duration: 28, delay: 2.4, drift: 11, kind: "dot", color: "pink" },
  { left: 43, top: 92, size: 6, duration: 25, delay: 0.3, drift: -5, kind: "star", color: "gold" },
  { left: 72, top: 6, size: 7, duration: 27, delay: 1.4, drift: 7, kind: "star", color: "pink" },
  { left: 58, top: 34, size: 5, duration: 30, delay: 2.6, drift: -8, kind: "dot", color: "white" },
];

function colorFor(c: "pink" | "gold" | "white") {
  if (c === "pink") return COL_PINK;
  if (c === "gold") return COL_GOLD;
  return COL_WHITE;
}

function BlessingParticles({ reduced }: { reduced: boolean }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      aria-hidden
    >
      {BLESSING_PARTICLES.map((p, i) => {
        const col = colorFor(p.color);
        if (reduced) {
          if (p.kind === "dot") {
            return (
              <span
                key={i}
                className="absolute block rounded-full"
                style={{
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  width: Math.max(3, p.size * 0.45),
                  height: Math.max(3, p.size * 0.45),
                  background: col,
                  opacity: 0.2,
                  boxShadow: `0 0 ${p.size}px ${col}`,
                }}
              />
            );
          }
          return (
            <span
              key={i}
              className="absolute select-none"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                fontSize: `${p.size}px`,
                color: col,
                opacity: 0.22,
              }}
            >
              {p.kind === "heart" ? "❤️" : "✨"}
            </span>
          );
        }
        return (
          <motion.div
            key={i}
            className="absolute flex select-none items-center justify-center"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size + 4,
              height: p.size + 4,
              marginLeft: -(p.size + 4) / 2,
              marginTop: -(p.size + 4) / 2,
            }}
            initial={{ opacity: 0 }}
            animate={{
              y: [0, -38, -18, 0],
              x: [0, p.drift * 0.4, -p.drift * 0.22, 0],
              opacity: [0, 0.48, 0.32, 0.18],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
              times: [0, 0.35, 0.72, 1],
            }}
          >
            {p.kind === "dot" ? (
              <span
                className="rounded-full"
                style={{
                  width: Math.max(3, p.size * 0.42),
                  height: Math.max(3, p.size * 0.42),
                  background: `radial-gradient(circle, ${col} 0%, transparent 70%)`,
                  boxShadow: `0 0 ${Math.round(p.size * 0.6)}px ${col}`,
                  opacity: 0.85,
                }}
              />
            ) : (
              <span
                style={{
                  fontSize: `${p.size}px`,
                  lineHeight: 1,
                  color: col,
                  textShadow: `0 0 ${Math.max(4, p.size)}px ${col}`,
                  filter: "drop-shadow(0 0 2px rgba(0,0,0,0.2))",
                }}
              >
                {p.kind === "heart" ? "❤️" : "✨"}
              </span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}


export function LoveLetter() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(sectionRef, { once: true, amount: 0.22 });

  const cursorX = useMotionValue(-10000);
  const cursorY = useMotionValue(-10000);
  const trail1x = useSpring(cursorX, { stiffness: 110, damping: 32 });
  const trail1y = useSpring(cursorY, { stiffness: 110, damping: 32 });
  const trail2x = useSpring(cursorX, { stiffness: 48, damping: 22 });
  const trail2y = useSpring(cursorY, { stiffness: 48, damping: 22 });
  const [trailOn, setTrailOn] = useState(false);
  const trailHideRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onSectionMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    cursorX.set(e.clientX - r.left);
    cursorY.set(e.clientY - r.top);
    setTrailOn(true);
    if (trailHideRef.current) window.clearTimeout(trailHideRef.current);
    trailHideRef.current = window.setTimeout(() => setTrailOn(false), 2000);
  };

  const onSectionMouseLeave = () => {
    cursorX.set(-10000);
    cursorY.set(-10000);
    setTrailOn(false);
    if (trailHideRef.current) {
      window.clearTimeout(trailHideRef.current);
      trailHideRef.current = null;
    }
  };

  useEffect(
    () => () => {
      if (trailHideRef.current) window.clearTimeout(trailHideRef.current);
    },
    []
  );

  const blocks = useMemo(() => letterLinesFromRaw(BENGALI_LETTER_RAW), []);
  const lastContentLineIndex = useMemo(
    () => blocks.reduce((last, b, i) => (b !== "__GAP__" ? i : last), 0),
    [blocks]
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxA = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [56, -56]);
  const parallaxB = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-32, 32]);
  const dimOpacity = useTransform(
    scrollYProgress,
    [0.15, 0.35, 0.65, 0.92],
    reduceMotion ? [0.08, 0.08, 0.08, 0.08] : [0, 0.14, 0.2, 0.12]
  );

  let lineDelayIndex = 0;

  return (
    <section
      id="love-letter"
      ref={sectionRef}
      aria-labelledby="love-letter-heading"
      className="relative scroll-mt-28 overflow-hidden px-5 py-28 sm:px-8 sm:py-36"
      onMouseMove={onSectionMouseMove}
      onMouseLeave={onSectionMouseLeave}
      style={{
        background:
          "linear-gradient(180deg, #030006 0%, #0c0309 35%, #140510 65%, #0a0208 100%), radial-gradient(ellipse 100% 55% at 50% 100%, rgba(255, 70, 120, 0.1), transparent 52%), radial-gradient(ellipse 80% 45% at 50% 0%, rgba(255, 100, 140, 0.06), transparent 48%)",
      }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 bg-black"
        style={{ opacity: dimOpacity }}
        aria-hidden
      />

      <motion.div
        className="pointer-events-none absolute left-1/2 top-[42%] h-[min(85vh,720px)] w-[min(120vw,52rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,95,130,0.22),rgba(80,10,40,0.08)_45%,transparent_70%)] blur-3xl"
        style={{ y: parallaxA }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[58%] h-[min(60vh,480px)] w-[min(100vw,40rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,140,170,0.12),transparent_65%)] blur-3xl"
        style={{ y: parallaxB }}
        aria-hidden
      />

      <BlessingParticles reduced={Boolean(reduceMotion)} />

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[min(88vh,760px)] w-[min(92vw,40rem)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,120,150,0.14),transparent_62%)] blur-2xl" aria-hidden />

      {!reduceMotion ? (
        <motion.div
          className="pointer-events-none absolute inset-0 z-[4]"
          aria-hidden
          initial={false}
          animate={{ opacity: trailOn ? 1 : 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <motion.span
            className="absolute left-0 top-0 h-1 w-1 rounded-full bg-[#ffd166]/40 blur-[1px]"
            style={{ x: trail1x, y: trail1y, translateX: "-50%", translateY: "-50%" }}
          />
          <motion.span
            className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#ff6b8a]/30 blur-[1.5px]"
            style={{ x: trail2x, y: trail2y, translateX: "-50%", translateY: "-50%" }}
          />
        </motion.div>
      ) : null}

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <motion.h2
          id="love-letter-heading"
          className="mb-8 font-caption text-3xl font-semibold tracking-[0.02em] text-[#ff6b8a] sm:mb-10 sm:text-4xl md:text-5xl"
          style={{ textShadow: "0 0 10px rgba(255, 100, 140, 0.4)" }}
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{
            duration: reduceMotion ? 0.35 : HEADING_DURATION,
            delay: 0,
            ease: EASE_IN_OUT,
          }}
        >
          A Love Letter
        </motion.h2>

        <div lang="bn" className="space-y-0">
          {blocks.map((block, i) => {
            if (block === "__GAP__") {
              return <div key={`gap-${i}`} className="h-6 sm:h-7" aria-hidden />;
            }
            const delayIndex = lineDelayIndex++;
            return (
              <LtrRevealLine
                key={`line-${i}`}
                delayIndex={delayIndex}
                baseDelay={reduceMotion ? HEADING_DURATION * 0.35 : BODY_REVEAL_START}
                inView={inView}
                reduceMotion={reduceMotion}
                className="font-bengali text-[1.05rem] font-normal leading-[1.72] text-rose-50/[0.94] sm:text-[1.14rem] sm:leading-[1.78]"
                sheen={Boolean(!reduceMotion && i === lastContentLineIndex)}
              >
                {block}
              </LtrRevealLine>
            );
          })}
        </div>
      </div>
    </section>
  );
}
