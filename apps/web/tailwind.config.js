/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#D9622B",   // turmeric-terracotta — approved Stage 4 token
        secondary: "#2E5339", // herb green — approved Stage 4 token
        cream: "#FAF6F0",     // warm off-white bg — approved Stage 4 token
        ink: "#2B2420",       // primary text
        mustard: "#E8A73D",   // signature highlight accent
        // "Artisanal Hearth" editorial palette — used by the redesigned
        // landing page only. Namespaced under `warm` so existing pages/
        // components that rely on the original tokens above are unaffected.
        warm: {
          primary: "#421e04",
          onPrimary: "#ffffff",
          secondary: "#994600",
          onSecondary: "#ffffff",
          secondaryFixed: "#ffdbc9",
          onSecondaryFixed: "#321200",
          surface: "#fff8f5",
          surfaceDim: "#e9d7c8",
          surfaceContainerLow: "#fff1e8",
          surfaceContainer: "#feeadc",
          surfaceContainerHigh: "#f8e5d6",
          surfaceContainerHighest: "#f2dfd1",
          onSurface: "#231a11",
          onSurfaceVariant: "#51443d",
          outline: "#84746c",
          backgroundCream: "#FBF3EC",
          white: "#ffffff",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        literata: ["var(--font-literata)", "serif"],
        dmsans: ["var(--font-dmsans)", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
        control: "8px",
      },
    },
  },
  plugins: [],
};
