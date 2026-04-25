import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { useTypingText } from "../hooks/useTypingText";
import { IntroCinematic } from "./IntroCinematic";

type Props = {
  onBegin: () => void;
  onTypingFinished: () => void;
};

const BURST_MS = 680;

export function EntryGate({ onBegin, onTypingFinished }: Props) {
  const [clicked, setClicked] = useState(false);
  const [burst, setBurst] = useState(false);
  const beginOnce = useRef(false);
  const typing = useTypingText("Hey... I made something for you ❤️", {
    msPerChar: 52,
    enabled: clicked,
    onComplete: () => {
      window.setTimeout(onTypingFinished, 900);
    },
  });

  return (
    <motion.div
      key="entry-overlay"
      className="fixed inset-0 z-[150] overflow-hidden bg-[#030008]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {!clicked && <IntroCinematic burst={burst} />}

      <AnimatePresence mode="wait">
        {!clicked ? (
          <motion.div
            key="intro-ui"
            className="relative z-20 flex min-h-full flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.65, ease: [0.42, 0, 0.58, 1] }}
          >
            <div className="pointer-events-none flex flex-1 flex-col items-center px-6 pt-14 text-center sm:pt-20">
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 1, ease: [0.42, 0, 0.58, 1] }}
                className="max-w-lg font-display text-xl italic leading-relaxed text-rose-100/75 drop-shadow-[0_0_40px_rgba(255,120,160,0.35)] sm:text-2xl md:text-3xl"
              >
                A quiet corner, just for you
              </motion.p>
            </div>

            <div className="pointer-events-auto flex justify-center px-6 pb-14 pt-6 sm:pb-16">
              <motion.button
                type="button"
                onClick={() => {
                  if (beginOnce.current) return;
                  beginOnce.current = true;
                  setBurst(true);
                  window.setTimeout(() => {
                    onBegin();
                    setClicked(true);
                  }, BURST_MS);
                }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8, ease: [0.42, 0, 0.58, 1] }}
                className="btn-neon-glass relative px-10 py-4 text-lg font-medium tracking-wide text-rose-50 shadow-[0_0_32px_rgba(255,77,141,0.25)] transition-shadow duration-300 hover:shadow-[0_0_48px_rgba(255,100,140,0.45)]"
              >
                Click… if you miss me 😊
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="type"
            className="absolute inset-0 z-30 flex items-center justify-center bg-[#030008]/80 px-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.42, 0, 0.58, 1] }}
          >
            <p className="max-w-lg text-center font-display text-2xl leading-relaxed text-rose-50/95 sm:text-3xl md:text-4xl">
              {typing}
              <motion.span
                className="ml-0.5 inline-block h-8 w-0.5 translate-y-1 bg-gradient-to-b from-rose-300 to-bloom align-middle"
                animate={{ opacity: [1, 0.25, 1] }}
                transition={{ repeat: Infinity, duration: 0.9 }}
              />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
