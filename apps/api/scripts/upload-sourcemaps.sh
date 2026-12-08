#!/bin/sh
# Runs after tsup. The Sentry esbuild plugin can't do this inside tsup: tsup
# writes dist/ only after esbuild's plugins have finished.
# Never fails the build: monitoring must not block a deploy.
set -u

if [ -z "${SENTRY_AUTH_TOKEN:-}" ]; then
	echo "Warning: SENTRY_AUTH_TOKEN is not set, so source maps are not uploaded to Sentry."
else
	# Injects debug IDs into dist/*.js, which is how Sentry matches errors to maps
	SENTRY_ORG=david-stafa SENTRY_PROJECT=ski-blazek-api SENTRY_CLI_NO_TELEMETRY=1 \
		sentry sourcemap upload dist --release "${RAILWAY_GIT_COMMIT_SHA:-local}" --no-wait ||
		echo "Warning: the Sentry source map upload failed; the build continues."
fi

rm -f dist/*.map
