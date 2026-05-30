/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mindcare: {
          // Forest Theme Palette
          forestFloor: "#EDE8DC",  // Sidebar Background
          forestDeep: "#2D5016",   // Active Nav / Primary
          forestMoss: "#4A7C2F",   // Labels / Secondary
          forestSage: "#D1DBBD",   // Hover states
          forestCream: "#F5F3EE",  // Main Background
          
          // Existing Palette (kept for compatibility)
          peach: "#FFE5D9",
          sky: "#D8E2DC",
          pink: "#FFE1E1",
          lavender: "#E8E1EF",
          sage: "#EAF4F4",
          cream: "#FFF9F0",
          butter: "#FFF5D7",
          bg: "#FCF9F6",
          card: "#FFFFFF",
          
          // Typography
          textPrimary: "#1A2E0B",   // Very dark forest green
          textSecondary: "#5C6B4E", // Muted forest green
          textAccent: "#2D5016",
          textCalm: "#4A7C2F",
          textGentle: "#7D8C6F",
          
          // Functional
          rose: "#FFB5B5",
          mint: "#C1E1C1",
        }
      },
      fontFamily: {
        heading: ["Fredoka", "sans-serif"],
        body: ["Quicksand", "sans-serif"],
        playful: ["Baloo 2", "cursive"],
      },
      borderRadius: {
        '4xl': '32px',
        '5xl': '48px',
        '6xl': '64px',
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(45, 80, 22, 0.08)',
        'premium': '0 20px 50px -12px rgba(45, 80, 22, 0.12)',
        'forest': '0 10px 30px -10px rgba(45, 80, 22, 0.15)',
      }
    },
  },
  plugins: [],
}
