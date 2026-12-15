import { defineStyleConfig } from "@zaakiyjs/styles";

const config = defineStyleConfig({
  brand: {
    identity: {
      name: "ZaakiyJS",
      slug: "zaakiyjs"
    },
    colors: {
      primary: "#191A23",
      accent: "#B9FF66",
      background: "#FFFFFF",
      surface: "#F3F3F3",
      "surface-dark": "#191A23",
      "surface-elevated": "#292A32",
      foreground: "#191A23",
      muted: "#4B4E5E",
      "foreground-inverse": "#FFFFFF",
      "muted-inverse": "#D1D5DB",
      border: "#191A23",
      "border-subtle": "#D4D6DC",
      focus: "#1D4ED8",
      danger: "#B91C1C"
    },
    spacing: {
      "0": "0px",
      "1": "0.25rem",
      "2": "0.5rem",
      "3": "0.75rem",
      "4": "1rem",
      "5": "1.25rem",
      "6": "1.5rem",
      "8": "2rem",
      "10": "2.5rem",
      "12": "3rem",
      "16": "4rem",
      "20": "5rem",
      "24": "6rem"
    },
    fonts: {
      brand: "'Anta', ui-sans-serif, system-ui, sans-serif",
      heading: "'DM Serif Display', Georgia, 'Times New Roman', serif",
      sans: "'Karla', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    },
    radii: {
      none: "0px",
      chip: "7px",
      button: "14px",
      md: "16px",
      lg: "28px",
      card: "45px",
      full: "9999px"
    },
    shadows: {
      none: "none",
      "hard-sm": "0px 3px 0px 0px #191A23",
      hard: "0px 5px 0px 0px #191A23"
    },
    typography: {
      fontSizes: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        md: "1.125rem",
        lg: "1.25rem",
        xl: "1.875rem",
        "2xl": "2.5rem",
        "3xl": "3.75rem"
      },
      fontWeights: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700"
      },
      lineHeights: {
        none: "1.05",
        tight: "1.18",
        normal: "1.5",
        relaxed: "1.65"
      },
      letterSpacing: {
        tight: "-0.025em",
        normal: "0em",
        wide: "0.02em"
      }
    },
    motion: {
      durations: {
        feedback: "120ms",
        enter: "220ms",
        slow: "360ms"
      },
      easings: {
        standard: "cubic-bezier(0.2, 0, 0, 1)"
      }
    },
    breakpoints: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1440px"
    },
    appearance: {
      light: {
        colors: {
          background: "#FFFFFF",
          surface: "#F3F3F3",
          foreground: "#191A23",
          muted: "#4B4E5E",
          border: "#191A23",
          focus: "#1D4ED8"
        }
      },
      dark: {
        colors: {
          background: "#111218",
          surface: "#191A23",
          foreground: "#F9FAFB",
          muted: "#D1D5DB",
          border: "#363847",
          focus: "#93C5FD"
        }
      }
    }
  },
  mode: "light",
  safelist: []
});

export default config;
