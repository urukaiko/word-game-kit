import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import UnoCSS from 'unocss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
	plugins: [UnoCSS(), sveltekit()],
	test: {
		include: ['src/**/*.{test,spec}.?(c|m)[jt]s?(x)'],
		resolve: {
			alias: {
				$lib: path.resolve(__dirname, './src/lib')
			}
		},
	},
	server: {
		host: '0.0.0.0',
		port: 5173,
		strictPort: false,
		watch: {
			usePolling: true
		}
	}
});
