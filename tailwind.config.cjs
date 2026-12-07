const { fontFamily } = require('tailwindcss/defaultTheme');
/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				// Spider-Man theme colors (red dominant, blue secondary)
				spider: {
					bg: '#1b1d1e',
					fg: '#e2e2e2',
					black: '#0a0b0c',
					gray: '#6e7275',
					'gray-dk': '#242728',
					'gray-ln': '#3a3f42',
					blue: '#5a7df4',
					'blue-dk': '#1d4fff',
					red: '#ff4d4d',
					'red-dk': '#e65c5c',
					cyan: '#6083ff',
					magenta: '#9d8cff',
					orange: '#ff884d',
					yellow: '#e6c85c',
					selection: '#070e4f',
					cursor: '#ff4d4d',
				},
				// Semantic aliases
				card: 'var(--card)',
				border: 'var(--border)',
				muted: 'var(--muted)',
				accent: 'var(--accent)',
				'accent-hover': 'var(--accent-hover)',
				'accent-blue': 'var(--accent-blue)',
				'accent-blue-hover': 'var(--accent-blue-hover)',
				'mode-color': 'var(--mode-color)',
				'mode-normal': 'var(--mode-normal)',
				'mode-insert': 'var(--mode-insert)',
				'mode-visual': 'var(--mode-visual)',
				'mode-command': 'var(--mode-command)',
				'mode-replace': 'var(--mode-replace)',
			},
			fontFamily: {
				defaultMono: [...fontFamily.mono],
				mono: ['JetBrains Mono', ...fontFamily.mono]
			}
		}
	},
	plugins: []
};