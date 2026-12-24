import { defineConfig } from 'vite';

export default defineConfig(() => ({
	// Relative paths work for any repository name on GitHub Pages
	base: './',
	server: {
		port: 3000,
		strictPort: true,
	},
}));
