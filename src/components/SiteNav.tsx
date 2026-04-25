import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useId, useMemo, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#our-story", label: "Our Story" },
  { href: "#memories", label: "Memories" },
  { href: "#love-letter", label: "Love Letter" },
];

type Props = { visible: boolean };

const PINK = "#ff6b8a";
const LINE_GLOW = "0 0 10px rgba(255,100,140,0.6), 0 0 18px rgba(255,107,138,0.35)";

function RomanticMenuIcon({ open }: { open: boolean }) {
  const line =
    "absolute left-[calc(50%-0.625rem)] h-0.5 w-5 rounded-full sm:left-[calc(50%-0.625rem)]";
  return (
    <span className="relative block h-8 w-8" aria-hidden>
      <motion.span
        className={line}
        style={{
          backgroundColor: PINK,
          boxShadow: LINE_GLOW,
          transformOrigin: "50% 50%",
        }}
        animate={{
          top: open ? "50%" : "26%",
          rotate: open ? 45 : 0,
          y: open ? "-1px" : "0px",
          scale: open ? 1.06 : 1,
        }}
        transition={{ duration: 0.48, ease: [0.4, 0, 0.2, 1] }}
      />
      <motion.span
        className="absolute left-1/2 top-1/2 text-[0.68rem] leading-none"
        style={{ filter: "drop-shadow(0 0 6px rgba(255,100,140,0.55))" }}
        animate={{
          x: "-50%",
          y: "-50%",
          scale: open ? 0.35 : 1,
          opacity: open ? 0 : 1,
        }}
        transition={{ duration: 0.36, ease: [0.4, 0, 0.2, 1] }}
      >
        ❤️
      </motion.span>
      <motion.span
        className={line}
        style={{
          backgroundColor: PINK,
          boxShadow: LINE_GLOW,
          transformOrigin: "50% 50%",
        }}
        animate={{
          top: open ? "50%" : "74%",
          rotate: open ? -45 : 0,
          y: open ? "-1px" : "0px",
          scale: open ? 1.06 : 1,
        }}
        transition={{ duration: 0.48, ease: [0.4, 0, 0.2, 1] }}
      />
    </span>
  );
}

function MenuParticles() {
  const items = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 17) % 84)}%`,
        top: `${10 + ((i * 23) % 78)}%`,
        delay: (i % 5) * 0.35,
        duration: 5 + (i % 4),
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {items.map((p) => (
        <motion.span
          key={p.id}
          className="absolute text-[0.55rem] opacity-[0.12] sm:text-[0.6rem]"
          style={{ left: p.left, top: p.top }}
          initial={{ y: 0, opacity: 0.1 }}
          animate={{
            y: [-6, 6, -4, 0],
            opacity: [0.08, 0.16, 0.1, 0.12],
            rotate: [-4, 4, -2, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ❤
        </motion.span>
      ))}
    </div>
  );
}

type OverlayProps = {
  id: string;
  onClose: () => void;
};

function MobileMenuCloseButton({ onClose }: { onClose: () => void }) {
  return (
    <motion.button
      type="button"
      aria-label="Close menu"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{
        scale: 1.1,
        boxShadow: "0 0 18px rgba(255,100,140,0.65), 0 0 32px rgba(255,107,138,0.35)",
      }}
      whileTap={{ scale: 0.96 }}
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      className="pointer-events-auto fixed right-[max(1rem,env(safe-area-inset-right,0px))] top-[max(1rem,env(safe-area-inset-top,0px))] z-[25] flex h-11 min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-black/30 px-2.5 py-2 backdrop-blur-md outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[#ff6b8a]/60"
      style={{
        color: PINK,
        boxShadow: "0 0 10px rgba(255,100,140,0.5)",
      }}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden
      >
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
      </svg>
    </motion.button>
  );
}

function MobileMenuOverlay({ id, onClose }: OverlayProps) {
  const handleNav = useCallback(() => {
    onClose();
  }, [onClose]);

  return (
    <motion.div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="pointer-events-auto fixed inset-0 z-[120] md:hidden"
    >
      <motion.button
        type="button"
        aria-label="Close menu"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
        className="absolute inset-0 z-0 cursor-default border-0 bg-gradient-to-b from-black via-[#0a0308] via-30% to-[#1a0510] p-0"
        style={{
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
        onClick={onClose}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br from-transparent via-[rgba(255,77,109,0.06)] to-[rgba(255,107,138,0.12)]"
        aria-hidden
      />

      <MobileMenuCloseButton onClose={onClose} />

      <motion.nav
        initial={{ opacity: 0, x: 28 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.52, ease: [0.4, 0, 0.2, 1] }}
        className="pointer-events-auto relative z-[2] flex h-full flex-col items-center justify-center px-8 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(5.5rem,env(safe-area-inset-top)+4rem)]"
        onClick={(e) => e.stopPropagation()}
      >
        <MenuParticles />

        <ul className="relative z-[1] flex w-full max-w-sm flex-col items-stretch gap-0 text-center">
          {links.map((l, i) => (
            <li key={l.href} className="w-full">
              {i > 0 ? (
                <div
                  className="mx-auto my-5 h-px max-w-[12rem] bg-gradient-to-r from-transparent via-[#ff6b8a]/45 to-transparent shadow-[0_0_12px_rgba(255,100,140,0.35)]"
                  aria-hidden
                />
              ) : null}
              <motion.a
                href={l.href}
                onClick={handleNav}
                className="font-display text-2xl tracking-wide text-white/95"
                style={{ textShadow: "0 0 24px rgba(255,100,140,0.15)" }}
                whileHover={{
                  scale: 1.04,
                  textShadow:
                    "0 0 28px rgba(255,100,140,0.55), 0 0 48px rgba(255,107,138,0.25), 0 0 2px rgba(255,255,255,0.2)",
                  color: "rgba(255, 248, 252, 1)",
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 380, damping: 22 }}
              >
                {l.label}
              </motion.a>
            </li>
          ))}
        </ul>
      </motion.nav>
    </motion.div>
  );
}

export function SiteNav({ visible }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuPanelId = `mobile-menu-${menuId.replace(/:/g, "")}`;

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!visible) setMenuOpen(false);
  }, [visible]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);
  const toggleMenu = useCallback(() => setMenuOpen((o) => !o), []);

  if (!visible) return null;

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[130] overflow-visible px-3 pt-3 sm:px-5 sm:pt-4"
    >
      <div className="nav-glass nav-header-glow pointer-events-auto mx-auto max-w-6xl overflow-hidden rounded-2xl backdrop-blur-xl sm:rounded-3xl">
        <nav
          className="grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 py-3 pl-5 pr-3 max-md:gap-x-4 sm:gap-x-5 sm:py-3.5 sm:pl-7 sm:pr-5"
          aria-label="Main"
        >
          <a
            href="#home"
            className="group flex min-h-[2.5rem] min-w-0 shrink-0 items-center gap-2.5 overflow-visible whitespace-nowrap px-0.5 py-0.5 md:min-h-[2.25rem] md:gap-2 md:px-0 md:py-0"
            aria-label="SubhaXRituparna, home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="nav-brand font-caption font-semibold italic tracking-[0.06em] antialiased sm:tracking-[0.055em] md:tracking-[0.045em]">
              SubhaXRituparna
            </span>
            <span className="nav-brand-heart shrink-0 text-xl sm:text-2xl md:text-lg" aria-hidden>
              ❤️
            </span>
          </a>

          <div className="hidden min-w-0 justify-self-end overflow-x-auto overflow-y-visible [-ms-overflow-style:none] [scrollbar-width:none] md:block [&::-webkit-scrollbar]:hidden">
            <ul className="flex flex-nowrap items-center justify-end gap-0.5 sm:gap-1">
              {links.map((l) => (
                <li key={l.href} className="shrink-0">
                  <a
                    href={l.href}
                    className="nav-link text-[0.62rem] font-medium uppercase tracking-[0.12em] sm:text-[0.7rem] sm:tracking-[0.16em]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="justify-self-end md:hidden">
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls={menuPanelId}
              className="pointer-events-auto flex min-h-[2.75rem] min-w-[2.75rem] items-center justify-center rounded-xl border border-transparent text-[#ff6b8a] outline-none transition-[transform,box-shadow] hover:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-rose/50 active:scale-[0.96]"
            >
              <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
              <RomanticMenuIcon open={menuOpen} />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen ? <MobileMenuOverlay id={menuPanelId} onClose={closeMenu} /> : null}
      </AnimatePresence>
    </motion.header>
  );
}
