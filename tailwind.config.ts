import type { Config } from "tailwindcss";

export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Organica", "sans-serif"],
        organica: ["Organica", "sans-serif"],
        sans: ["var(--font-roboto)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        hover: {
          ink: "#242324",
          obsidian: "#181718",
          charcoal: "#2E2D2E",
          gray: "#A6A5A3",
          muted: "#575654",
          bone: "#E7E7E3",
          boneLight: "#F0F0EC",
        },
        black: "#242324",
        white: "#E7E7E3",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
        "out-ui": "cubic-bezier(0.23, 1, 0.32, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
