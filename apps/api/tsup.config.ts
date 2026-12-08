import { defineConfig } from 'tsup'

export default defineConfig({
	// instrument is its own entry because `node --import` loads it before index
	entry: ['src/index.ts', 'src/instrument.ts'],
	format: ['esm'],
	target: 'es2024',
	platform: 'node',
	clean: true,
	// uploaded to Sentry and removed by scripts/upload-sourcemaps.sh
	sourcemap: true,
	noExternal: [/@ski-blazek\/[\w-]+/],
	external: ['pg', /^@prisma\//, 'better-auth', /^better-auth\//],
})
