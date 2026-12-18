export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { navy: '#07142E', ink: '#0B1F4A', electric: '#126BFF', cyanx: '#19C2D8', mint: '#22C98D' },
    fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    boxShadow: { soft: '0 20px 50px rgba(7,20,46,.12)' }
  } },
  plugins: []
}
