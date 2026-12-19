module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        indigo: "rgb(var(--indigo) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        marigold: "rgb(var(--marigold) / <alpha-value>)",
        rani: "rgb(var(--rani) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        mut: "rgb(var(--mut) / <alpha-value>)",
        cream: "rgb(var(--color-cream) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--color-accent) / <alpha-value>)",
          strong: "rgb(var(--color-accent-strong) / <alpha-value>)",
          soft: "rgb(var(--color-accent-soft) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-hind)", "system-ui", "sans-serif"],
        display: ["var(--font-bricolage)", "var(--font-hind)", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 12px 32px -16px rgb(var(--color-ink) / 0.18)",
        lift: "0 18px 40px -18px rgb(var(--color-ink) / 0.24)",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
    },
  },
  plugins: [],
}
