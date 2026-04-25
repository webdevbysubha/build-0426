import { motion } from "framer-motion";

export function HeroAmbient() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[7] overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_85%_at_50%_42%,rgba(255,77,109,0.14)_0%,transparent_58%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(255,133,162,0.1),transparent_55%)]" />
      <motion.div
        className="absolute -left-[30%] top-0 h-full w-[55%] bg-[linear-gradient(105deg,rgba(255,120,160,0.14)_0%,transparent_70%)] blur-3xl"
        animate={{ opacity: [0.35, 0.55, 0.4] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-[28%] top-[10%] h-[90%] w-[50%] bg-[linear-gradient(260deg,rgba(255,77,109,0.1)_0%,transparent_72%)] blur-3xl"
        animate={{ opacity: [0.3, 0.5, 0.35] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      />
      <motion.div
        className="absolute -left-[18%] top-[6%] h-[min(52vw,400px)] w-[min(52vw,400px)] rounded-full bg-[radial-gradient(circle,rgba(255,133,162,0.35)_0%,transparent_70%)] blur-[100px]"
        animate={{ opacity: [0.4, 0.62, 0.45], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      {[11, 76, 62, 26, 86, 7, 50, 44].map((left, i) => (
        <motion.span
          key={i}
          className="absolute h-[3px] w-[3px] rounded-full bg-gradient-to-br from-white/90 to-rose-200/80 shadow-[0_0_14px_rgba(255,120,160,0.95)]"
          style={{ left: `${left}%`, top: `${18 + i * 9}%` }}
          animate={{ opacity: [0.2, 0.95, 0.25], scale: [0.5, 1.15, 0.65] }}
          transition={{
            duration: 5 + i * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.35,
          }}
        />
      ))}
    </div>
  );
}
