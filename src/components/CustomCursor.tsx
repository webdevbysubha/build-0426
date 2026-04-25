import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const OFF = -128;

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(pointer: fine)").matches : false
  );

  const mouseX = useMotionValue(OFF);
  const mouseY = useMotionValue(OFF);
  const springX = useSpring(mouseX, { stiffness: 220, damping: 26, mass: 0.45 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 26, mass: 0.45 });
  const [pressing, setPressing] = useState(false);

  const active = finePointer && !reduceMotion;

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.cursor;
    document.body.style.cursor = "none";
    return () => {
      document.body.style.cursor = prev;
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    const down = () => setPressing(true);
    const up = () => setPressing(false);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [active, mouseX, mouseY]);

  if (!active) return null;

  return (
    <motion.span
      className="pointer-events-none fixed left-0 top-0 z-[2147483000] select-none"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        fontSize: "clamp(1.25rem, 2.4vw, 1.75rem)",
        lineHeight: 1,
        filter: "drop-shadow(0 2px 10px rgba(255, 100, 140, 0.45)) drop-shadow(0 0 14px rgba(255, 200, 220, 0.25))",
      }}
      animate={{ scale: pressing ? 1.14 : 1 }}
      transition={{ type: "spring", stiffness: 520, damping: 28 }}
      aria-hidden
    >
      🥺
    </motion.span>
  );
}
