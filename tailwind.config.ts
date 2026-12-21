import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        rose: { DEFAULT: "#F6A6C1", soft: "#FDE9F0" },
        ciel: { DEFAULT: "#BDE8F5", soft: "#E8F6FB" },
        menthe: { DEFAULT: "#C8EBD8", soft: "#EAF7F0" },
        lilas: { DEFAULT: "#DCC9F0", soft: "#F2EBFA" },
        encre: "#1F4B45",
        sapin: { DEFAULT: "#1E6B61", dark: "#154E47" },
        creme: "#FCEFE8",
        aqua: { DEFAULT: "#D3EDE8", soft: "#E6F5F2" },
      },
      borderRadius: { carte: "1.5rem" },
      boxShadow: { doux: "0 8px 24px -12px rgba(41,68,92,0.18)" },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        arabe: ["var(--font-arabe)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
