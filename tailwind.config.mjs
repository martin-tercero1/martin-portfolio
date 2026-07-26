import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      /* Dark blueprint — deep slate ground, two semantic accents.
         cobalt = the system / structure. signal = metrics & latency, nothing else. */
      ground: "#16202B",
      surface: "#1E2A38",
      raised: "#263546",
      line: "#33455A",
      ink: "#E4EAF1",
      slate: "#8C9BAB",
      cobalt: "#5B8DEF",
      "cobalt-dim": "#3A63B8",
      signal: "#E8A33D",
      ok: "#4FB286",
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', ...defaultTheme.fontFamily.sans],
        sans: ['"IBM Plex Sans"', ...defaultTheme.fontFamily.sans],
        mono: ['"IBM Plex Mono"', ...defaultTheme.fontFamily.mono],
      },
      fontSize: {
        eyebrow: ["0.6875rem", { lineHeight: "1", letterSpacing: "0.16em" }],
      },
      maxWidth: {
        shell: "1180px",
        prose: "62ch",
      },
      borderRadius: {
        panel: "10px",
      },
    },
  },
  plugins: [],
};
