/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
      colors: {
        ink: '#09090b',
        safarii: {
          void: '#020604',
          night: '#04110c',
          emerald: '#0f3d2e',
          leaf: '#1f7a55',
          mint: '#78f5bd',
          gold: '#d8b35c',
          ivory: '#f4f1e8',
          smoke: '#93a49a',
        },
        cinema: {
          night: '#05060a',
          panel: '#11131a',
          line: '#272a35',
          gold: '#f5c76b',
          ember: '#ff6b35',
          mist: '#d7dde8',
        },
      },
      boxShadow: {
        cinematic: '0 24px 80px rgba(0, 0, 0, 0.35)',
        emerald: '0 24px 90px rgba(7, 37, 25, 0.52)',
      },
      backgroundImage: {
        'stage-radial':
          'radial-gradient(circle at 50% 0%, rgba(245, 199, 107, 0.18), transparent 38%), linear-gradient(135deg, #05060a 0%, #10131c 52%, #05060a 100%)',
        'safarii-stage':
          'radial-gradient(circle at 16% 12%, rgba(120, 245, 189, 0.16), transparent 28%), radial-gradient(circle at 78% 18%, rgba(216, 179, 92, 0.13), transparent 24%), linear-gradient(135deg, #020604 0%, #04110c 44%, #092017 100%)',
      },
    },
  },
  plugins: [],
}
