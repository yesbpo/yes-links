import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--yl-primary)",
          foreground: "var(--yl-primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--yl-secondary)",
          foreground: "var(--yl-secondary-foreground)",
        },
        destructive: {
          DEFAULT: "var(--yl-destructive)",
          foreground: "var(--yl-destructive-foreground)",
        },
        warning: {
          DEFAULT: "var(--yl-warning)",
          foreground: "var(--yl-warning-foreground)",
        },
        info: {
          DEFAULT: "var(--yl-info)",
          foreground: "var(--yl-info-foreground)",
        },
        muted: {
          DEFAULT: "var(--yl-muted)",
          foreground: "var(--yl-muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--yl-accent)",
          foreground: "var(--yl-accent-foreground)",
        },
      },
      borderRadius: {
        lg: "var(--yl-radius)",
        md: "calc(var(--yl-radius) - 2px)",
        sm: "calc(var(--yl-radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-yl-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
