import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ParallaxImage } from "../ParallaxImage";

type Props = { finaleSrc: string };

export function FinalSurprise({ finaleSrc }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const bgOpacity = useTransform(scrollYProgress, [0.2, 0.65], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-6 py-24 pb-[max(2rem,calc(env(safe-area-inset-bottom,0px)+1.5rem))] sm:py-32"
    >
      <motion.div style={{ opacity: bgOpacity }} className="pointer-events-none absolute inset-0 z-0">
        <ParallaxImage
          src={finaleSrc}
          alt=""
          className="absolute inset-0 h-full w-full"
          innerClassName="opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/85 to-night/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(255,100,140,0.1),transparent_55%)]" />
      </motion.div>

      {/* Bottom vignette: readability without hiding the whole photo */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[min(52dvh,28rem)] bg-gradient-to-t from-[rgba(0,0,0,0.42)] via-[rgba(0,0,0,0.18)] to-transparent sm:h-[min(48dvh,32rem)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center translate-y-[clamp(2.25rem,11dvh,6.25rem)] sm:translate-y-[clamp(2.75rem,9dvh,5rem)] md:translate-y-[clamp(3.25rem,10dvh,5.5rem)] lg:translate-y-[clamp(3.5rem,10dvh,5.25rem)]">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1 }}
          className="font-display text-3xl italic text-white/90 sm:text-4xl md:text-5xl"
        >
          This is just the beginning...
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.45, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 font-display text-4xl sm:text-5xl md:text-6xl"
        >
          <span className="gradient-text">Forever to go</span> <span className="text-white">❤️</span>
        </motion.p>
      </div>
    </section>
  );
}
