import tailwindcssAnimate from "tailwindcss-animate";
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "Noto Sans",
          "sans-serif",
        ],
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Lora", "ui-serif", "Georgia", "Cambria", "Times New Roman", "Times", "serif"],
        mono: [
          "Space Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "Liberation Mono",
          "Courier New",
          "monospace",
        ],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          glow: "hsl(var(--primary-glow))",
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
        // ── Cyber Crimson Accent ──
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          glow: "var(--accent-glow)",
          subtle: "hsl(var(--accent-subtle))",
          muted: "hsl(var(--accent-muted))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
          hover: "hsl(var(--card-hover))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // ── Crimson direct-access tokens ──
        crimson: {
          50: "hsl(343 85% 95%)",
          100: "hsl(343 85% 90%)",
          200: "hsl(343 80% 80%)",
          300: "hsl(343 80% 68%)",
          400: "hsl(343 85% 58%)",
          500: "hsl(343 85% 50%)",
          600: "hsl(343 80% 42%)",
          700: "hsl(343 75% 34%)",
          800: "hsl(343 70% 26%)",
          900: "hsl(343 65% 18%)",
          950: "hsl(343 60% 10%)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(50px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        // ── Crimson Pulse ──
        "crimson-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 hsl(343 85% 50% / 0)" },
          "50%": { boxShadow: "0 0 28px 8px hsl(343 85% 50% / 0.18)" },
        },
        // ── Organic blob morph ──
        "blob-morph": {
          "0%,  100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "25%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%" },
          "50%": { borderRadius: "50% 60% 30% 60% / 30% 60% 70% 40%" },
          "75%": { borderRadius: "40% 60% 50% 40% / 60% 30% 60% 50%" },
        },
        // ── Curtain wipe for page transitions ──
        "curtain-in": {
          "0%": { transform: "scaleX(0)", transformOrigin: "left" },
          "50%": { transform: "scaleX(1)", transformOrigin: "left" },
          "50.001%": { transformOrigin: "right" },
          "100%": { transform: "scaleX(0)", transformOrigin: "right" },
        },
        // ── Magnetic button ripple ──
        "btn-ripple": {
          "0%": { transform: "scale(0)", opacity: "0.6" },
          "100%": { transform: "scale(2.5)", opacity: "0" },
        },
        // ── Grid line shimmer ──
        "grid-illuminate": {
          "0%, 100%": { opacity: "0.03" },
          "50%": { opacity: "0.07" },
        },
        // ── Crimson accent border rotation ──
        "crimson-border-spin": {
          "0%": { "--crimson-angle": "0deg" },
          "100%": { "--crimson-angle": "360deg" },
        },
        // ── SVG path draw ──
        "path-draw": {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" },
        },
        // ── Orb breathing ──
        "orb-breathe": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.6" },
          "50%": { transform: "scale(1.08)", opacity: "0.8" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in-up": "fade-in-up 0.6s ease-out forwards",
        "scale-in": "scale-in 0.5s ease-out forwards",
        "slide-in-right": "slide-in-right 0.6s ease-out forwards",
        shimmer: "shimmer 2s linear infinite",
        "crimson-pulse": "crimson-pulse 3s ease-in-out infinite",
        "blob-morph": "blob-morph 12s ease-in-out infinite",
        "grid-illuminate": "grid-illuminate 6s ease-in-out infinite",
        "orb-breathe": "orb-breathe 6s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        // Crimson accent gradients
        "gradient-crimson": "linear-gradient(135deg, hsl(343 85% 50%), hsl(0 0% 10%))",
        "gradient-crimson-subtle": "linear-gradient(135deg, hsl(343 85% 50% / 0.15), hsl(343 70% 40% / 0.05))",
        // Multi-stop obsidian-crimson gradient
        "gradient-obsidian-crimson": "linear-gradient(135deg, hsl(240 6% 4%) 0%, hsl(0 0% 12%) 35%, hsl(343 50% 20% / 0.4) 65%, hsl(0 0% 12%) 100%)",
        // Card hover gradient
        "gradient-card-crimson": "linear-gradient(145deg, hsl(343 85% 50% / 0.06), transparent 60%)",
      },
      boxShadow: {
        "2xs": "var(--shadow-2xs)",
        xs: "var(--shadow-xs)",
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
        "2xl": "var(--shadow-2xl)",
        // Crimson glow shadows
        "crimson-sm": "0 0 12px hsl(343 85% 50% / 0.25)",
        "crimson-md": "0 0 24px hsl(343 85% 50% / 0.3), 0 0 60px hsl(343 85% 50% / 0.1)",
        "crimson-lg": "0 0 40px hsl(343 85% 50% / 0.4), 0 0 100px hsl(343 85% 50% / 0.15)",
        // Inner crimson glow
        "crimson-inner": "inset 0 1px 0 hsl(343 85% 50% / 0.1), inset 0 -1px 0 hsl(343 85% 50% / 0.05)",
        // Elevated card with crimson tint
        "card-crimson": "0 10px 40px -10px hsl(343 85% 50% / 0.15), 0 0 20px hsl(343 85% 50% / 0.08)",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
