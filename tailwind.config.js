/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./cookies.html", "./politica-de-privacidade.html"],
  theme: {
    extend: {
      colors: {
        "on-surface-variant": "#43474d",
        "inverse-on-surface": "#ebf1f9",
        "surface-container-high": "#e3e9f1",
        secondary: "#4b5563",
        "surface-container": "#e8eef6",
        "on-surface": "#111827",
        surface: "#f8fafc",
        "surface-container-low": "#f1f5f9",
        "surface-container-lowest": "#ffffff"
      },
      borderRadius: {
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "space-md": "1rem",
        margin: "2rem",
        "space-xl": "3rem",
        "space-lg": "1.5rem",
        gutter: "1.5rem",
        "space-sm": "0.5rem",
        "space-xs": "0.25rem"
      },
      fontFamily: {
        headline: ["Montserrat", "sans-serif"],
        body: ["Open Sans", "sans-serif"],
        "headline-xl": ["Montserrat", "sans-serif"],
        "body-md": ["Open Sans", "sans-serif"],
        "headline-md": ["Montserrat", "sans-serif"],
        "headline-sm": ["Montserrat", "sans-serif"],
        "label-data": ["Montserrat", "sans-serif"],
        "body-sm": ["Open Sans", "sans-serif"]
      },
      fontSize: {
        "headline-xl": ["40px", { lineHeight: "48px", letterSpacing: "-0.01em", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "headline-md": ["22px", { lineHeight: "28px", fontWeight: "600" }],
        "headline-lg": ["28px", { lineHeight: "36px", fontWeight: "700" }],
        "headline-sm": ["18px", { lineHeight: "24px", fontWeight: "600" }],
        "label-data": ["13px", { lineHeight: "16px", letterSpacing: "0.06em", fontWeight: "700" }],
        "body-sm": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        caption: ["12px", { lineHeight: "16px", fontWeight: "400" }]
      }
    }
  },
  plugins: []
};
