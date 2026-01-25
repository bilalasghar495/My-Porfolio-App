/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class', // Enable dark mode with class strategy
  theme: {
    extend: {
      /**
       * COLORS
       * Dark-first theme with Angular Red as primary
       * Usage: bg-primary, text-primary, border-surface-light
       */
      colors: {
        // Primary - Angular Red
        primary: {
          DEFAULT: '#DD0031',
          light: '#FF1744',
          dark: '#B8002B',
        },
        // Backgrounds - Near-black / Charcoal
        background: {
          DEFAULT: '#0A0A0A',
          elevated: '#121212',
          card: '#1A1A1A',
        },
        // Surfaces - Neutral grays
        surface: {
          light: '#2A2A2A',
          DEFAULT: '#1F1F1F',
          dark: '#151515',
        },
        // Text colors
        text: {
          primary: '#FFFFFF',
          secondary: '#B0B0B0',
          tertiary: '#6B6B6B',
          muted: '#4A4A4A',
        },
        // Accent - For highlights and CTAs
        accent: {
          DEFAULT: '#00D9FF',
          light: '#33E1FF',
          dark: '#00B8D9',
        },
        // Border colors
        border: {
          DEFAULT: '#2A2A2A',
          light: '#3A3A3A',
          focus: '#DD0031',
        },
      },

      /**
       * FONT FAMILY
       * Primary: Inter
       * Usage: font-sans (default for body text)
       */
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },

      /**
       * SPACING
       * Extended spacing scale for consistent layout
       * Usage: p-18, m-22, gap-14
       */
      spacing: {
        '18': '4.5rem',   // 72px
        '22': '5.5rem',   // 88px
        '26': '6.5rem',   // 104px
        '30': '7.5rem',   // 120px
      },

      /**
       * BORDER RADIUS
       * Rounded corners with 12px as default
       * Usage: rounded-default, rounded-card, rounded-button
       */
      borderRadius: {
        'default': '12px',
        'card': '16px',
        'button': '8px',
        'input': '10px',
        'tag': '6px',
      },

      /**
       * BOX SHADOW
       * Soft shadows for depth (no harsh outlines)
       * Usage: shadow-soft, shadow-card, shadow-elevated
       */
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.4)',
        'card': '0 4px 16px rgba(0, 0, 0, 0.5)',
        'elevated': '0 8px 24px rgba(0, 0, 0, 0.6)',
        'button': '0 2px 12px rgba(221, 0, 49, 0.3)',
        'accent': '0 2px 12px rgba(0, 217, 255, 0.3)',
      },

      /**
       * TRANSITIONS
       * Fast, subtle animations
       * Usage: transition-fast, transition-smooth
       */
      transitionDuration: {
        'fast': '150ms',
        'smooth': '250ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },

      /**
       * ANIMATIONS
       * Subtle, modern animations
       * Usage: animate-fade-in, animate-slide-up
       */
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.25s ease-out',
        'fade-out': 'fade-out 0.15s ease-in',
        'slide-up': 'slide-up 0.3s ease-out',
        'slide-down': 'slide-down 0.3s ease-out',
      },
    },
  },
  plugins: [],
}
