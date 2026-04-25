import { motion, useInView, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, type RefObject } from "react";
import { StoryTimelineImage } from "../StoryTimelineImage";

const moments = [
  { title: "Where it began", caption: "The first laugh that made time slow down.", year: "2022" },
  { title: "Growing closer", caption: "Late nights, honest words, and quiet certainty.", year: "2023" },
  { title: "Choosing each other", caption: "Through ordinary days and extraordinary love.", year: "2024" },
  { title: "Still falling", caption: "Soft habits, fierce loyalty, and a heart that stays.", year: "2025" },
];

type Props = { images: { src: string; id: string }[] };

function useStorySectionCursorGlow(sectionRef: RefObject<HTMLElement | null>, disabled: boolean) {
  const cx = useRef(0);
  const cy = useRef(0);
  const tx = useRef(0);
  const ty = useRef(0);
  const rafId = useRef(0);

  const tick = useCallback(() => {
    const el = sectionRef.current;
    if (!el) {
      rafId.current = 0;
      return;
    }
    const lerp = 0.14;
    cx.current += (tx.current - cx.current) * lerp;
    cy.current += (ty.current - cy.current) * lerp;
    el.style.setProperty("--story-glow-x", `${cx.current}px`);
    el.style.setProperty("--story-glow-y", `${cy.current}px`);
    const dx = tx.current - cx.current;
    const dy = ty.current - cy.current;
    if (dx * dx + dy * dy > 0.35) {
      rafId.current = requestAnimationFrame(tick);
    } else {
      rafId.current = 0;
    }
  }, [sectionRef]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || disabled) return;

    const init = () => {
      const r = el.getBoundingClientRect();
      const ix = r.width * 0.5;
      const iy = r.height * 0.28;
      cx.current = ix;
      cy.current = iy;
      tx.current = ix;
      ty.current = iy;
      el.style.setProperty("--story-glow-x", `${ix}px`);
      el.style.setProperty("--story-glow-y", `${iy}px`);
    };
    init();

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      tx.current = e.clientX - r.left;
      ty.current = e.clientY - r.top;
      if (!rafId.current) {
        rafId.current = requestAnimationFrame(tick);
      }
    };

    el.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("resize", init, { passive: true });
    return () => {
      el.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", init);
      cancelAnimationFrame(rafId.current);
      rafId.current = 0;
    };
  }, [sectionRef, disabled, tick]);
}

export function OurStory({ images }: Props) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  useStorySectionCursorGlow(sectionRef, !!reduceMotion);

  return (
    <section
      id="our-story"
      ref={sectionRef}
      className="relative scroll-mt-28 overflow-hidden px-4 py-28 sm:px-6 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,100,140,0.1),transparent_50%)]" />
      {!reduceMotion && (
        <div
          className="pointer-events-none absolute inset-0 z-[1] mix-blend-screen opacity-[0.92]"
          style={{
            background:
              "radial-gradient(circle clamp(100px, 16vw, 200px) at var(--story-glow-x, 50%) var(--story-glow-y, 28%), rgba(255,100,140,0.2) 0%, rgba(255,100,140,0.1) 32%, rgba(255,100,140,0.04) 52%, transparent 62%)",
          }}
          aria-hidden
        />
      )}
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 0.8 }}
          className="font-display text-4xl text-white sm:text-5xl"
        >
          Our <span className="gradient-text">Story</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="mx-auto mt-4 max-w-xl text-white/50"
        >
          Four years told in glances, adventures, and the small moments that mean everything.
        </motion.p>
      </div>

      <div className="relative z-10 mx-auto mt-16 max-w-4xl md:mt-20">
        <div className="absolute left-[1.125rem] top-0 hidden h-full w-px bg-gradient-to-b from-bloom/55 via-rose-300/35 to-transparent md:left-1/2 md:block md:-translate-x-1/2" />
        <ul className="space-y-14 md:space-y-28">
          {moments.map((m, i) => (
            <TimelineRow key={m.year} moment={m} image={images[i]} alignLeft={i % 2 === 0} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function TimelineRow({
  moment,
  image,
  alignLeft,
  index,
}: {
  moment: (typeof moments)[0];
  image?: { src: string; id: string };
  alignLeft: boolean;
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <li
      ref={ref}
      className={`relative flex flex-col gap-4 md:flex-row md:items-center md:gap-8 ${
        alignLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Mobile: stacked column. md+: original zig-zag timeline (half / half). */}
      <div
        className={`order-1 flex w-full min-w-0 max-w-xl flex-col gap-3 text-left md:order-none md:w-1/2 md:max-w-none md:shrink-0 md:gap-0 ${
          alignLeft ? "md:pr-12 md:text-right" : "md:pl-12"
        }`}
      >
        <motion.span
          initial={{ opacity: 0, x: alignLeft ? 20 : -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: index * 0.05 }}
          className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-bloom/85 md:text-xs md:tracking-[0.25em]"
        >
          {moment.year}
        </motion.span>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="flex flex-wrap items-center gap-x-2.5 gap-y-1 md:mt-2 md:block md:gap-0"
        >
          <h3 className="font-display text-xl font-medium leading-snug text-white md:text-3xl">
            {moment.title}
          </h3>
          <span
            className="select-none text-base leading-none text-bloom/90 md:hidden"
            aria-hidden
          >
            ❤
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="text-sm leading-relaxed text-white/55 md:mt-2 md:text-base md:text-white/45"
        >
          {moment.caption}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="order-2 z-[1] mx-auto w-full max-w-md px-4 md:order-none md:mx-0 md:w-1/2 md:min-w-0 md:max-w-none md:shrink-0 md:px-0"
      >
        <div className="glass relative overflow-hidden rounded-2xl shadow-glow-sm">
          {image ? (
            <StoryTimelineImage src={image.src} alt={moment.title} />
          ) : (
            <div className="flex aspect-[4/5] w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#140810] to-night text-white/30">
              Your memory
            </div>
          )}
        </div>
      </motion.div>

      {/* Timeline node: md+ only (mobile uses inline ❤ next to title) */}
      <div className="absolute left-0 top-6 z-[2] hidden h-9 w-9 items-center justify-center rounded-full border border-bloom/40 bg-night shadow-glow-sm md:left-1/2 md:flex md:-translate-x-1/2">
        <span className="text-xs text-bloom">♥</span>
      </div>
    </li>
  );
}
