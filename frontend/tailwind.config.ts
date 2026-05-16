import type { Config } from "tailwindcss";

const config: Config = {
  // Tailwind 4 uses CSS-first configuration in app/globals.css
  // This file is kept for compatibility with certain tools/IDE extensions
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-poppins)", "ui-sans-serif", "system-ui"],
      },
      colors: {
        primary: {
          DEFAULT: "#0052FF", // Brydence Blue
        },
        secondary: {
          DEFAULT: "#0A0A0B", // Deep Black
        }
      }
    },
  },
  plugins: [],
};
export default config;
