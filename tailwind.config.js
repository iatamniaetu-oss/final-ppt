/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Cairo', 'Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
        arabic: ['Cairo', '"Noto Sans Arabic"', 'Segoe UI', 'Tahoma', 'sans-serif'],
      },
      colors: {
        safarii: {
          void: '#020604',
          night: '#04110c',
          pine: '#061410',
          emerald: '#0f3d2e',
          leaf: '#1f7a55',
          mint: '#78f5bd',
          gold: '#d8b35c',
          ivory: '#f0ede4',
          smoke: '#7a9485',
          slate: '#3a5247',
        },
      },
      boxShadow: {
        keynote: '0 32px 100px rgba(0,0,0,0.48), 0 8px 28px rgba(0,0,0,0.3)',
        spatial: '0 16px 56px rgba(0,0,0,0.38), 0 4px 14px rgba(0,0,0,0.2)',
        emerald: '0 24px 90px rgba(7,37,25,0.52)',
        'mint-glow': '0 0 36px rgba(120,245,189,0.2)',
        'gold-glow': '0 0 36px rgba(216,179,92,0.18)',
      },
      backgroundImage: {
        'safarii-stage':
          'radial-gradient(ellipse at 50% 110%, rgba(120,245,189,0.07) 0%, transparent 55%), radial-gradient(ellipse at 15% 50%, rgba(6,20,16,0.95) 0%, transparent 55%), linear-gradient(160deg, #020804 0%, #061410 55%, #020804 100%)',
      },
    },
  },
  plugins: [],
}
