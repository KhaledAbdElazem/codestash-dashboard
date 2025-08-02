import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cyberpunk color palette
        'cyber-dark': '#0a0a0a',
        'cyber-darker': '#050505',
        'cyber-gray': '#1a1a1a',
        'cyber-light-gray': '#2a2a2a',
        'cyber-blue': '#00d4ff',
        'cyber-pink': '#ff006e',
        'cyber-green': '#00ff88',
        'cyber-purple': '#8b5cf6',
        'cyber-yellow': '#ffff00',
        'cyber-orange': '#ff8500',
      },
      fontFamily: {
        'mono': ['Fira Code', 'Monaco', 'Cascadia Code', 'Ubuntu Mono', 'monospace'],
        'cyber': ['Orbitron', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-in': 'slide-in 0.3s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            opacity: '1',
            boxShadow: '0 0 5px currentColor',
          },
          '50%': {
            opacity: '.8',
            boxShadow: '0 0 20px currentColor, 0 0 30px currentColor',
          },
        },
        'slide-in': {
          '0%': {
            transform: 'translateX(-100%)',
            opacity: '0',
          },
          '100%': {
            transform: 'translateX(0)',
            opacity: '1',
          },
        },
        'fade-in': {
          '0%': {
            opacity: '0',
            transform: 'translateY(10px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
      boxShadow: {
        'cyber': '0 0 10px currentColor',
        'cyber-lg': '0 0 20px currentColor, 0 0 40px currentColor',
        'cyber-glow': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.1), 0 0 20px currentColor',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
export default config;
