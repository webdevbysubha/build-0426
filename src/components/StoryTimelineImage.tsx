import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Props = { src: string; alt: string; className?: string };

export function StoryTimelineImage({ src, alt, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-1.5%", "1.5%"]);

  return (
    <div ref={ref} className={`relative w-full ${className}`.trim()}>
      <div className="relative aspect-[4/5] w-full">
        <div className="absolute inset-0 p-2 md:p-2.5">
          <div className="relative h-full w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#140810] via-night to-[#180612]">
            <img
              src={src}
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-[-12%] h-[124%] w-[124%] object-cover object-[center_30%] opacity-45 blur-2xl"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/75 via-night/20 to-night/35" />
            <motion.div
              style={{ y }}
              className="relative z-10 flex h-full w-full items-center justify-center px-0 py-0 md:px-5 md:py-5"
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="max-h-full max-w-full object-contain object-[center_30%] max-md:h-full max-md:w-full max-md:object-cover max-md:object-top"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
