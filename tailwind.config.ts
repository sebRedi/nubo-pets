import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        nubo: {
          aqua: '#1eb7ce',
          aquaDark: '#0797ac',
          orange: '#ff7048',
          coral: '#ff8a6a',
          cream: '#fff7ed',
          ink: '#10242b',
          mint: '#dff9f6'
        }
      },
      boxShadow: {
        soft: '0 20px 60px rgba(16, 36, 43, 0.12)',
        glow: '0 20px 80px rgba(30, 183, 206, 0.28)'
      },
      backgroundImage: {
        'nubo-radial': 'radial-gradient(circle at 20% 10%, rgba(30,183,206,.28), transparent 32%), radial-gradient(circle at 80% 0%, rgba(255,112,72,.20), transparent 30%)'
      }
    }
  },
  plugins: []
}

export default config
