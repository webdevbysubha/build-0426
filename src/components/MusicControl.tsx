import { motion } from "framer-motion";

type Props = {
  playing: boolean;
  onToggle: () => void;
  visible: boolean;
};

export function MusicControl({ playing, onToggle, visible }: Props) {
  if (!visible) return null;
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.97 }}
      onClick={onToggle}
      className="btn-neon-glass group fixed bottom-6 right-6 z-[200] flex items-center gap-2.5 px-5 py-3 text-sm font-medium tracking-wide text-rose-50/95"
      aria-label={playing ? "Pause music" : "Play music"}
    >
      <span className="relative flex h-2.5 w-2.5">
        {playing && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bloom/60" />
        )}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full shadow-[0_0_12px_rgba(255,100,140,0.9)] ${playing ? "bg-gradient-to-br from-rose-200 to-bloom" : "bg-rose-200/60"}`}
        />
      </span>
      <span>{playing ? "Pause" : "Play"}</span>
    </motion.button>
  );
}
