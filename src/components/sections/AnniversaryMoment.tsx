import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { HeartBurst } from "../HeartBurst";

export function AnniversaryMoment() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const [burst, setBurst] = useState(false);
  const fired = useRef(false);

  useEffect(() => {
    if (!inView || fired.current) return;
    const t = window.setTimeout(() => {
      fired.current = true;
      setBurst(true);
    }, 900);
    return () => window.clearTimeout(t);
  }, [inView]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[70dvh] flex-col items-center justify-center overflow-hidden px-6 py-28 text-center"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,100,140,0.18),transparent_55%),radial-gradient(circle_at_50%_60%,rgba(255,77,109,0.14),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={
          inView ? { opacity: 1, scale: 1, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } } : {}
        }
        className="relative z-10 max-w-4xl"
      >
        <HeartBurst active={burst} />
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Today we celebrate</p>
        <h2 className="mt-6 font-display text-4xl leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="gradient-text">25 April 2026</span>
          <br />
          <span className="text-white/90">🤗 4 Years Completed </span>
          <span className="inline-block">❤️</span>
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="mx-auto mt-8 max-w-md text-lg text-white/50"
        >
          Not an ending - a doorway. Another year of choosing love on purpose.
        </motion.p>
      </motion.div>
    </section>
  );
}
