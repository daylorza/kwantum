import { readFileSync } from 'node:fs';
import { parse } from '@iarna/toml';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const netlify = parse(readFileSync(new URL('./netlify.toml', import.meta.url), 'utf8'));

export default defineConfig({
	plugins: [sveltekit()],
	define: { __SITE_HEADERS__: JSON.stringify(netlify.headers.find(rule => rule.for === '/*').values) },
	build: {
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (id.endsWith('/three/build/three.core.js')) return 'three-core';
				}
			}
		}
	},
	server: {
		// honour the harness-assigned port in dev previews; fall back to vite's default
		port: Number(process.env.PORT) || 5173,
		strictPort: false
	}
});
