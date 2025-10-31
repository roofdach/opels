/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular"],
      },
      colors: {
        // You can tweak these to match OpalClient’s style
        primary: "#0A84FF",
        secondary: "#1C1C1E",
        accent: "#007AFF",
        background: "#FFFFFF",
        foreground: "#000000",
        composer: {
          primary: 'hsl(217, 16%, 22%)', // Define your custom HSL color
        },
        highlight: 'hsl(221, 15%, 20%)', // Another custom HSL color
      },
      boxShadow: {
        highlight: '0 0 10px rgba(255, 255, 255, 0.5)',
      },
      container: {
        center: true,
        padding: "1rem",
        screens: {
          sm: "640px",
          md: "768px",
          lg: "1024px",
          xl: "1280px",
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/backdrop-filter'), // Add this plugin
  ],
};
