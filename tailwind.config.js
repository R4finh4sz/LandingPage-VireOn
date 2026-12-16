/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        ink: '#05070b',
        panel: '#080c13',
        panel2: '#0b111a',
        edge: { DEFAULT: '#18212f', strong: '#2b3a52' },
        accent: { DEFAULT: '#2f6bff', soft: '#5b8cff' },
        signal: '#22e1ff',
        mute: '#97a3b8',
        dim: '#6b778c',
      },
      keyframes: {
        lineUp: { from: { transform: 'translateY(110%)' }, to: { transform: 'translateY(0)' } },
        fadeUp: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        ping2: { '0%': { transform: 'scale(1)', opacity: '0.6' }, '100%': { transform: 'scale(2.6)', opacity: '0' } },
      },
      animation: {
        'line-up': 'lineUp 1s cubic-bezier(.2,.7,.1,1) both',
        'fade-up': 'fadeUp .7s ease both',
        marquee: 'marquee 42s linear infinite',
        blink: 'blink 1s steps(2) infinite',
        ping2: 'ping2 2s ease-out infinite',
      },
    },
  },
  plugins: [],
}
