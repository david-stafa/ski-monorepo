import { sentryEsbuildPlugin } from '@sentry/node/esbuild'
import { defineConfig } from 'tsup'

export default defineConfig({
	// instrument is its own entry because `node --import` loads it before index
	entry: ['src/index.ts', 'src/instrument.ts'],
	format: ['esm'],
	target: 'es2024',
	platform: 'node',
	clean: true,
	sourcemap: true,
	noExternal: [/@ski-blazek\/[\w-]+/],
	external: ['pg', /^@prisma\//, 'better-auth', /^better-auth\//],
	esbuildPlugins: [
		// Without SENTRY_AUTH_TOKEN (dev, CI, local builds) the upload is skipped
		// with a warning and the build still succeeds.
		sentryEsbuildPlugin({
			org: 'david-stafa',
			project: 'ski-blazek-api',
			authToken: process.env.SENTRY_AUTH_TOKEN,
			release: { name: process.env.RAILWAY_GIT_COMMIT_SHA },
			sourcemaps: { delete: true },
			// express and @trpc/server stay outside the bundle; the --import hook instruments them
			buildTimeInstrumentation: false,
			telemetry: false,
		}),
	],
})
