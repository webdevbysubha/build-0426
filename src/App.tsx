import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  galleryImages,
  getFinaleImageSrc,
  getTimelineImages,
  heroBackgroundUrl,
  songUrl,
} from "./assets";
import { CustomCursor } from "./components/CustomCursor";
import { EntryGate } from "./components/EntryGate";
import { OpeningFireworks } from "./components/OpeningFireworks";
import { FloatingHearts } from "./components/FloatingHearts";
import { Lightbox } from "./components/Lightbox";
import { MusicControl } from "./components/MusicControl";
import { SiteNav } from "./components/SiteNav";
import { AnniversaryMoment } from "./components/sections/AnniversaryMoment";
import { FinalSurprise } from "./components/sections/FinalSurprise";
import { IntroScene } from "./components/sections/IntroScene";
import { LoveLetter } from "./components/sections/LoveLetter";
import { MemoryGallery } from "./components/sections/MemoryGallery";
import { OurStory } from "./components/sections/OurStory";

export default function App() {
  const [gateVisible, setGateVisible] = useState(true);
  const [journeyStarted, setJourneyStarted] = useState(false);
  const [openingFireworks, setOpeningFireworks] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const timeline = getTimelineImages(4);
  const heroSrc = heroBackgroundUrl || galleryImages[0]?.src;
  const finaleSrc = getFinaleImageSrc();

  const beginAudio = useCallback(() => {
    const el = audioRef.current;
    if (!el || !songUrl) return;
    el.volume = 0.38;
    void el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  const onOpeningFireworksComplete = useCallback(() => {
    setOpeningFireworks(false);
  }, []);

  useEffect(() => {
    if (journeyStarted) setOpeningFireworks(true);
  }, [journeyStarted]);

  const toggleMusic = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play().then(() => setPlaying(true));
    } else {
      el.pause();
      setPlaying(false);
    }
  }, []);

  return (
    <div className="relative min-h-dvh bg-night text-white">
      {songUrl ? (
        <audio
          ref={audioRef}
          src={songUrl}
          loop
          playsInline
          preload="auto"
          className="hidden"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      ) : null}

      <motion.div
        initial={false}
        animate={{
          opacity: journeyStarted ? 1 : 0,
          filter: journeyStarted ? "blur(0px)" : "blur(12px)",
        }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className={`relative ${!journeyStarted ? "pointer-events-none select-none" : ""}`}
      >
        {openingFireworks ? (
          <OpeningFireworks onComplete={onOpeningFireworksComplete} />
        ) : null}
        {journeyStarted && <FloatingHearts count={26} scope="viewport" className="z-[1]" />}
        <main className="relative z-[10]">
          <IntroScene heroSrc={heroSrc} />
          <OurStory images={timeline} />
          <MemoryGallery images={galleryImages} onPick={setLightboxIndex} />
          <LoveLetter />
          <AnniversaryMoment />
          {finaleSrc ? (
            <FinalSurprise finaleSrc={finaleSrc} />
          ) : (
            <section className="flex min-h-[50dvh] items-center justify-center px-6 py-24 text-center text-white/50">
              Add photos to the assets folder
            </section>
          )}
        </main>
      </motion.div>

      <AnimatePresence onExitComplete={() => setJourneyStarted(true)}>
        {gateVisible && (
          <EntryGate onBegin={beginAudio} onTypingFinished={() => setGateVisible(false)} />
        )}
      </AnimatePresence>

      <SiteNav visible={journeyStarted} />
      <MusicControl playing={playing} onToggle={toggleMusic} visible={!gateVisible} />
      <Lightbox
        images={galleryImages.map((g) => g.src)}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />

      <CustomCursor />
    </div>
  );
}
