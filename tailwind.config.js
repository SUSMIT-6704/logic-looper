/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],

  theme: {
    extend: {

      /* Heatmap cell pulse animation */
      keyframes: {
        pulseGrow: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.5)' },
          '100%': { transform: 'scale(1)' }
        },

        /* Streak fire glow animation */
        fireGlow: {
          '0%': { transform: 'scale(1)', opacity: '0.9' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '0.9' }
        }
      },

      animation: {
        pulseGrow: "pulseGrow 1.2s ease-in-out",
        fireGlow: "fireGlow 1s ease-in-out infinite"
      }

    }
  },

  plugins: []
}