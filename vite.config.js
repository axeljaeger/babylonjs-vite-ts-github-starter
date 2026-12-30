import Sonda from 'sonda/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
	// Relative paths work for any repository name on GitHub Pages
	base: './',
	plugins: [
		mode === 'analyze' &&
			Sonda({
				outputDir: 'dist',
				filename: 'bundle-report',
				format: ['html', 'json'],
				open: false,
				gzip: true,
			}),
	],
	build: {
		// Sonda needs source maps, the published build does not include them
		sourcemap: mode === 'analyze',
	},
	server: {
		port: 3000,
		strictPort: true,
	},
}));
