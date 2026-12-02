export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { obsidian: '#090D16', indigo: { 600: '#4F46E5' }, violet: { 600: '#7C3AED' }, ink: '#0F172A', body: '#475569', alabaster: '#F8FAFC' },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
