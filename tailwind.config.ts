import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      fontFamily: {
        sans: ["Outfit", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        "content-bg": "hsl(var(--content-bg))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
          dark: "hsl(var(--card-dark))",
          "dark-foreground": "hsl(var(--card-dark-foreground))",
          accent: "hsl(var(--card-accent))",
        },
        player: {
          ifood: "hsl(var(--player-ifood))",
          "99food": "hsl(var(--player-99food))",
          rappi: "hsl(var(--player-rappi))",
          keeta: "hsl(var(--player-keeta))",
        },
        "filter-active": "hsl(var(--filter-active))",
        "filter-dark": "hsl(var(--filter-dark))",
        "sidebar-bg": "hsl(var(--sidebar-bg))",
        "sidebar-border": "hsl(var(--sidebar-border))",
        "sidebar-active-bg": "hsl(var(--sidebar-active-bg))",
        "sidebar-active-text": "hsl(var(--sidebar-active-text))",
        "sidebar-section": "hsl(var(--sidebar-section))",
        "sidebar-text": "hsl(var(--sidebar-text))",
        "header-line": "hsl(var(--header-line))",
        "badge-positive-bg": "hsl(var(--badge-positive-bg))",
        "badge-positive-text": "hsl(var(--badge-positive-text))",
        "badge-negative-bg": "hsl(var(--badge-negative-bg))",
        "badge-negative-text": "hsl(var(--badge-negative-text))",
        "badge-neutral-bg": "hsl(var(--badge-neutral-bg))",
        "badge-neutral-text": "hsl(var(--badge-neutral-text))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "1rem",
        "2xl": "1.25rem",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
