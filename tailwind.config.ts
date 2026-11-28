import type { Config } from "tailwindcss";

/**
 * Design tokens from Corporate Identity Edition 03 (Nov 2026), section 05.
 * One accent, used sparingly: aim for ~70% white, 25% graphite, 5% orange.
 */
const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        white: "#FFFFFF", // primary page
        wash: "#F5F5F5", // panels and cards
        rule: "#D9DADD", // 1px structure
        graphite: "#202124", // text and fills
        night: "#121315", // dark covers
        orange: "#C5522C", // fills and large type
        orangetext: "#B84D29", // small text only (AA on wash)
      },
      fontFamily: {
        display: ['"Inter Tight"', "ui-sans-serif", "system-ui", "sans-serif"],
        body: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"DM Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        display: "-0.025em", // headings / wordmark tracking
        word: "0.025em", // CHARLIE wordmark
        label: "0.12em", // DM Mono labels
        descriptor: "0.18em", // TECH HOLDINGS descriptor
      },
      maxWidth: {
        page: "1280px",
        reading: "62ch",
      },
    },
  },
  plugins: [],
};

export default config;
