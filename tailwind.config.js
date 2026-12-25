/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F5F0',
        porcelain: '#FFFFFF',
        obsidian: '#14161B',
        cobalt: '#2563EB',
        tangerine: '#F97316',
        emeraldLive: '#10B981',
        stoneBorder: '#E6E2D8',
      },
      fontFamily: {
        display: ['"Microsoft YaHei"', '"微软雅黑"', '"Plus Jakarta Sans"', '"PingFang SC"', 'sans-serif'],
        sans: ['"Microsoft YaHei"', '"微软雅黑"', '"Inter"', '"PingFang SC"', 'sans-serif'],
        mono: ['"Microsoft YaHei"', '"微软雅黑"', '"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        tile: '22px',
        inner: '12px',
      },
      boxShadow: {
        tile: '0 1px 2px rgba(20, 22, 27, 0.04), 0 4px 12px rgba(20, 22, 27, 0.03)',
        tileHover: '0 8px 24px rgba(20, 22, 27, 0.08), 0 2px 6px rgba(20, 22, 27, 0.04)',
        tactile: '0 2px 0 rgba(20, 22, 27, 0.08)',
      },
    },
  },
  plugins: [],
};
