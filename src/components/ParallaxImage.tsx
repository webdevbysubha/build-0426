import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  innerClassName?: string;
  objectPosition?: string;
  scaleStops?: [number, number, number];
};

export function ParallaxImage({
  src,
  alt,
  className = "",
  innerClassName = "",
  objectPosition,
  scaleStops = [1.12, 1.04, 1.1],
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], scaleStops);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y, scale }} className="h-full w-full will-change-transform">
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover ${innerClassName}`}
          style={objectPosition ? { objectPosition } : undefined}
          loading="lazy"
        />
      </motion.div>
    </div>
  );
}
