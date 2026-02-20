/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0E2A47',
        secondary: '#1F3C88',
        accent: '#D4A017',
        surface: '#F6F3EE',
        muted: '#5C6B73',
        ink: '#0E2A47',
        ivory: '#F6F3EE',
        success: '#059669',
        danger: '#DC2626'
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      boxShadow: {
        soft: '0 14px 34px rgba(14, 42, 71, 0.10)',
        card: '0 16px 32px rgba(14, 42, 71, 0.14)',
        glow: '0 0 28px rgba(212, 160, 23, 0.30)',
        glass: '0 18px 38px rgba(14, 42, 71, 0.24)'
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.22) 1px, transparent 0)',
        'hero-veil':
          'linear-gradient(to bottom, rgba(14,42,71,0.75), rgba(14,42,71,0.85))'
      }
    }
  },
  plugins: []
};
