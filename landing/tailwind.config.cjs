module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        instrument: ['"Instrument Serif"', 'serif']
      },
      colors: {
        primary: {
          DEFAULT: '#8b5cf6',
          600: '#7c3aed'
        }
      }
    }
  },
  plugins: []
}
