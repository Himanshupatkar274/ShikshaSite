/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      "colors": {
              "on-surface": "#0b1c30",
              "on-tertiary-fixed-variant": "#5a431a",
              "secondary-fixed": "#6bfe9c",
              "surface-bright": "#f8f9ff",
              "inverse-primary": "#b9c6eb",
              "primary": "#04122e",
              "surface-tint": "#515e7e",
              "on-primary": "#ffffff",
              "surface-variant": "#d3e4fe",
              "surface-container-highest": "#d3e4fe",
              "primary-container": "#1a2744",
              "surface-container-high": "#dce9ff",
              "on-primary-fixed-variant": "#3a4665",
              "secondary-container": "#6bfe9c",
              "on-surface-variant": "#45464d",
              "surface-container-low": "#eff4ff",
              "surface-container-lowest": "#ffffff",
              "on-secondary-fixed-variant": "#005228",
              "on-tertiary": "#ffffff",
              "error-container": "#ffdad6",
              "on-secondary": "#ffffff",
              "outline-variant": "#c5c6ce",
              "on-tertiary-container": "#a88a5a",
              "secondary": "#006d37",
              "surface-dim": "#cbdbf5",
              "on-tertiary-fixed": "#271900",
              "on-secondary-container": "#00743a",
              "primary-fixed": "#d9e2ff",
              "background": "#f8f9ff",
              "tertiary": "#1d1100",
              "primary-fixed-dim": "#b9c6eb",
              "surface-container": "#e5eeff",
              "on-secondary-fixed": "#00210c",
              "on-background": "#0b1c30",
              "tertiary-fixed": "#ffdeab",
              "outline": "#75777e",
              "inverse-surface": "#213145",
              "tertiary-container": "#372400",
              "secondary-fixed-dim": "#4ae183",
              "error": "#ba1a1a",
              "surface": "#f8f9ff",
              "on-primary-fixed": "#0d1b37",
              "inverse-on-surface": "#eaf1ff",
              "on-error": "#ffffff",
              "tertiary-fixed-dim": "#e3c28d",
              "on-error-container": "#93000a",
              "on-primary-container": "#828eb1"
      },
      "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
      },
      "spacing": {
              "gutter": "24px",
              "margin-desktop": "40px",
              "margin-mobile": "16px",
              "unit": "8px",
              "container-max": "1280px"
      },
      "fontFamily": {
              "h3": ["Inter"],
              "h2": ["Inter"],
              "h1": ["Inter"],
              "body-lg": ["Inter"],
              "label-md": ["Inter"],
              "caption": ["Inter"],
              "body-md": ["Inter"]
      },
      "fontSize": {
              "h3": ["24px", {"lineHeight": "1.3", "letterSpacing": "-0.01em", "fontWeight": "600"}],
              "h2": ["36px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700"}],
              "h1": ["48px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700"}],
              "body-lg": ["18px", {"lineHeight": "1.6", "letterSpacing": "0", "fontWeight": "400"}],
              "label-md": ["14px", {"lineHeight": "1.4", "letterSpacing": "0.02em", "fontWeight": "500"}],
              "caption": ["12px", {"lineHeight": "1.4", "letterSpacing": "0", "fontWeight": "400"}],
              "body-md": ["16px", {"lineHeight": "1.6", "letterSpacing": "0", "fontWeight": "400"}]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
