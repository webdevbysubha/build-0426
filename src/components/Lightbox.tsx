import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect } from "react";

type Props = {
  images: string[];
  activeIndex: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function Lightbox({ images, activeIndex, onClose, onIndexChange }: Props) {
  const open = activeIndex !== null && images.length > 0;
  const n = images.length;
  const safeIndex =
    activeIndex !== null ? Math.min(Math.max(0, activeIndex), Math.max(0, n - 1)) : 0;
  const src = open ? images[safeIndex] : null;

  const go = useCallback(
    (delta: number) => {
      if (activeIndex === null || n < 1) return;
      onIndexChange((activeIndex + delta + n) % n);
    },
    [activeIndex, n, onIndexChange]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, go]);

  return (
    <AnimatePresence>
      {open && src && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Memory viewer"
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black/88 p-4 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
        >
          <motion.button
            type="button"
            className="btn-neon-glass absolute right-4 top-4 z-10 px-4 py-2 text-sm text-rose-50/95"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
          >
            Close
          </motion.button>
          {n > 1 && (
            <>
              <motion.button
                type="button"
                aria-label="Previous"
                className="btn-neon-glass absolute left-3 top-1/2 z-10 -translate-y-1/2 px-3 py-4 text-lg text-rose-50/95 sm:left-6"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
              >
                ‹
              </motion.button>
              <motion.button
                type="button"
                aria-label="Next"
                className="btn-neon-glass absolute right-3 top-1/2 z-10 -translate-y-1/2 px-3 py-4 text-lg text-rose-50/95 sm:right-6"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
              >
                ›
              </motion.button>
            </>
          )}
          <motion.div
            key={safeIndex}
            className="relative flex max-h-[90vh] max-w-[min(96vw,1200px)] items-center justify-center"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={src}
              alt=""
              className="max-h-[88vh] max-w-full rounded-2xl object-contain shadow-[0_0_48px_rgba(255,100,140,0.25)]"
            />
            {n > 1 && (
              <p className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-center text-xs text-rose-200/50">
                {safeIndex + 1} / {n}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
