import type { Config } from "tailwindcss";

/**
 * Design tokens are sourced directly from the creative brief and the palette
 * abstracted from the supplied photographs. Keep these names semantic so a
 * later theme pass can retune values without touching component markup.
 */
const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        space: "#090B10", // near-black / deep space (base field)
        ivory: "#E5E2D7", // lunar-ivory text & paper
        rocket: "#D8212A", // rocket red accent (used sparingly)
        steel: "#C9CDD0", // brushed-steel silver
        teal: "#60737A", // muted teal-blue shadow
        archive: "#FAF5E8", // warm archive-paper tone
      },
      fontFamily: {
        // Editorial high-contrast serif for display; technical grotesk for utility.
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        grotesk: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.28em",
        wide2: "0.14em",
      },
      maxWidth: {
        reading: "62ch",
      },
      boxShadow: {
        // Directional, warm "physical paper" shadow — not the generic soft grey.
        paper:
          "0 2px 2px rgba(9,11,16,0.20), 0 14px 30px rgba(9,11,16,0.45), 0 40px 80px rgba(9,11,16,0.35)",
        "paper-sm":
          "0 1px 1px rgba(9,11,16,0.24), 0 8px 18px rgba(9,11,16,0.40)",
      },
      transitionTimingFunction: {
        archive: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "aperture-in": {
          "0%": { opacity: "0", transform: "scale(0.985)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "aperture-in": "aperture-in 900ms cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
