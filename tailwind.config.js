/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        script: ["Great Vibes", "cursive"],
        caption: ['"Playfair Display"', "Cormorant Garamond", "Georgia", "serif"],
        handwritten: ['"Dancing Script"', "Great Vibes", "cursive"],
        bengali: ['"Noto Serif Bengali"', "Georgia", "serif"],
        sans: ["Outfit", "system-ui", "sans-serif"],
      },
      colors: {
        night: "#030006",
        bloom: "#ff4d8d",
        rose: "#ff6b9d",
        blush: "#ffb3c9",
        violet: "#9d4edd",
        mist: "rgba(255, 255, 255, 0.06)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(ellipse 90% 55% at 50% 120%, rgba(255, 77, 141, 0.14), transparent 55%), radial-gradient(ellipse 70% 45% at 15% 20%, rgba(255, 133, 162, 0.1), transparent 50%), radial-gradient(ellipse 60% 40% at 85% 30%, rgba(255, 117, 143, 0.08), transparent 45%), radial-gradient(ellipse 80% 35% at 50% -10%, rgba(255, 77, 109, 0.12), transparent 50%)",
      },
      boxShadow: {
        glow: "0 0 36px rgba(255, 77, 141, 0.32), 0 0 72px rgba(255, 133, 162, 0.18)",
        "glow-sm": "0 0 18px rgba(255, 77, 141, 0.38), 0 0 40px rgba(255, 133, 162, 0.15)",
        neon: "0 0 22px rgba(255, 77, 141, 0.55), 0 0 48px rgba(255, 117, 143, 0.28), 0 0 88px rgba(255, 182, 212, 0.12)",
        "neon-soft": "0 0 20px rgba(255, 77, 141, 0.35), 0 0 44px rgba(255, 133, 162, 0.2)",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
