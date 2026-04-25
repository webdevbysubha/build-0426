import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FloatingHearts } from "../FloatingHearts";
import { HeroAmbient } from "../HeroAmbient";
import { ParallaxImage } from "../ParallaxImage";

type Props = { heroSrc?: string };

export function IntroScene({ heroSrc }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.15]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100dvh] flex-col items-center overflow-hidden scroll-mt-28 px-4 pb-28 pt-[clamp(5.75rem,15vh,9.5rem)] sm:px-6"
    >
      {heroSrc && (
        <motion.div style={{ scale: bgScale }} className="pointer-events-none absolute inset-0 z-0">
          <ParallaxImage
            src={heroSrc}
            alt=""
            className="absolute inset-0 h-full min-h-[100dvh] w-full"
            innerClassName="min-h-[100dvh] opacity-[0.52] sm:opacity-[0.58]"
            objectPosition="center 25%"
            scaleStops={[1.05, 1.02, 1.04]}
          />
          <div
            className="absolute inset-0 z-[1] bg-[linear-gradient(to_bottom,rgba(0,0,0,0.82)_0%,rgba(8,0,14,0.62)_28%,rgba(0,0,0,0.42)_52%,rgba(0,0,0,0.28)_78%,rgba(0,0,0,0.18)_100%)]"
            aria-hidden
          />
          <div
            className="absolute inset-0 z-[2] bg-[linear-gradient(to_bottom,rgba(3,0,8,0.58),rgba(3,0,8,0.22))]"
            aria-hidden
          />
          <div
            className="absolute inset-0 z-[3] bg-[radial-gradient(ellipse_98%_78%_at_50%_38%,transparent_22%,rgba(2,0,8,0.55)_72%,rgba(0,0,0,0.72)_100%)]"
            aria-hidden
          />
          <div
            className="absolute inset-0 z-[4] bg-[radial-gradient(ellipse_90%_70%_at_50%_45%,rgba(255,77,109,0.08),transparent_58%)]"
            aria-hidden
          />
          <div
            className="absolute inset-0 z-[5] shadow-[inset_0_0_min(28vw,200px)_rgba(0,0,0,0.55),inset_0_0_80px_rgba(0,0,0,0.45)]"
            aria-hidden
          />
        </motion.div>
      )}

      <FloatingHearts count={28} scope="local" className="z-[6]" />
      <HeroAmbient />

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex w-full max-w-4xl flex-col items-center overflow-visible text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 text-xs uppercase tracking-[0.32em] text-rose-50/75 sm:mb-6 sm:text-sm sm:tracking-[0.38em] sm:text-rose-50/80"
        >
          Our anniversary
        </motion.p>

        <div className="relative w-full max-w-3xl overflow-visible px-1 sm:px-2 sm:max-w-4xl">
          <div
            className="pointer-events-none absolute left-1/2 top-[48%] z-[1] h-[min(72vw,380px)] w-[min(92vw,34rem)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_72%_62%_at_50%_50%,rgba(0,0,0,0.58)_0%,rgba(0,0,0,0.32)_42%,rgba(0,0,0,0.08)_68%,transparent_100%)]"
            aria-hidden
          />
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[min(95vw,460px)] w-[min(95vw,460px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,100,140,0.22)_0%,transparent_68%)] blur-3xl"
            animate={{ scale: [1, 1.05, 1], opacity: [0.55, 0.85, 0.6] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          />
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.12, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-4 overflow-visible pb-1 sm:gap-5 sm:pb-2 md:gap-6"
          >
            <span className="hero-years block text-6xl font-bold leading-[1.06] sm:leading-[1.1] md:text-7xl lg:text-8xl">
              4 Years
            </span>
            <span className="flex flex-wrap items-end justify-center gap-2 sm:gap-3">
              <span className="hero-of-us max-w-full font-script text-6xl font-semibold leading-[1.02] sm:leading-none md:text-7xl lg:text-8xl">
                of usss...
              </span>
              <motion.span
                className="inline-block translate-y-[-2px] text-4xl drop-shadow-[0_0_18px_rgba(255,100,140,0.45)] sm:text-5xl"
                animate={{ scale: [1, 1.1, 1], rotate: [0, 4, -4, 0] }}
                transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
              >
                🥰
              </motion.span>
            </span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-9 max-w-md px-1 text-lg font-light leading-relaxed text-rose-50/65 sm:mt-10 sm:px-0 sm:text-lg md:mt-11"
        >
          Every chapter with you feels like home 🌼 soft, brave, and beautifully ours.
        </motion.p>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-rose-200/40"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
      >
        <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
      </motion.div>
    </section>
  );
}
