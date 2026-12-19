module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "rgb(var(--color-cream) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--color-accent) / <alpha-value>)",
          strong: "rgb(var(--color-accent-strong) / <alpha-value>)",
          soft: "rgb(var(--color-accent-soft) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "var(--font-noto-devanagari)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "var(--font-noto-serif-devanagari)", "Georgia", "serif"],
        "display-hi": ["var(--font-noto-serif-devanagari)", "var(--font-fraunces)", "serif"],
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
