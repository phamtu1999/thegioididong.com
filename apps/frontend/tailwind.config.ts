import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FDD835',
          dark: '#F9A825',
        },
        secondary: {
          DEFAULT: '#1976D2',
          dark: '#0D47A1',
        },
      },
    },
  },
  plugins: [],
};
export default config;
