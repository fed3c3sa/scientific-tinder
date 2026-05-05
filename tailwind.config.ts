import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#f5f3ee",
        ink: "#0d0d0d",
        muted: "#6b6b6b",
        line: "#ececdf",
        card: "#ffffff",
        mas: "#3a86ff",
        tiss: "#22a06b",
        ftms: "#e08a3c",
        lals: "#8b5cf6",
        chiprose: "#fdebe0",
        chipgreen: "#e1f1e3",
        chipblue: "#e3edff",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
