# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

**Ski Blazek** — a ski equipment management app. pnpm + Turborepo monorepo.

- `apps/api` — Express + tRPC backend (`@ski-blazek/api`)
- `apps/web` — React + Vite + TanStack Router frontend (`@ski-blazek/web`)
- `packages/database` — Prisma client + schema (`@ski-blazek/db`)
- `packages/auth` — better-auth server + client factories (`@ski-blazek/auth`)
- `packages/ui` — shared shadcn/ui components with Tailwind v4 (`@ski-blazek/ui`)
- `packages/typescript-config`, `packages/tailwind-config` — shared tooling

Biome (root `biome.json`) handles formatting, linting, and import sorting for the whole monorepo — there is no per-package lint config.

TypeScript is **7.x — the native Go compiler** — pinned once in the `pnpm-workspace.yaml` catalog. `tsc` is used only for typechecking; nothing in the repo emits with it (the API bundles via tsup/esbuild, web via Vite) and nothing imports the TypeScript API. Note TS 7 ships no `tsserver.js`, so editors need the TypeScript native extension rather than a `typescript.tsdk` setting.

## Commands

```bash
# Root (runs all apps via Turbo)
pnpm dev          # start all dev servers (TUI mode)
pnpm build        # build everything
pnpm check        # biome ci — format + lint + import sort, no writes
pnpm format       # biome check --write — autofix
pnpm check-types  # typecheck all packages
pnpm test         # API integration tests (needs docker Postgres up)
pnpm format       # format all packages

# Database (run from root or packages/database)
pnpm turbo db:migrate   # prisma migrate dev (creates migration files)
pnpm turbo db:generate  # regenerate Prisma client after schema changes
pnpm turbo db:deploy    # prisma migrate deploy (production)

# Individual app dev
pnpm --filter @ski-blazek/api dev
pnpm --filter @ski-blazek/web dev
```

## Local environment setup

1. Copy `.env.example` to `.env` at the repo root
2. Start Postgres: `docker-compose up -d` (runs on port **5433**)
3. Run migrations: `pnpm turbo db:migrate`
4. Start dev: `pnpm dev`

Tests: with Postgres up, `pnpm test`. They run against a separate `ski_blazek_test` database on the same container — created and migrated automatically, truncated before every test, never the dev database. Override with `TEST_DATABASE_URL` (its name must end in `_test`).

The `.env` file is read by all packages (the DB client and Prisma config walk up the directory tree to find it).

Default ports: API on **3001**, web on **5174**.

## Architecture

### tRPC — type-safe API

The API exposes only tRPC (no REST for data). The router tree is:

```
appRouter
└── equipment
    ├── ski
    ├── skiBoot
    ├── snowboard
    ├── snowboardBoot
    └── helmet
```

Each equipment domain follows a consistent layout:

```
routers/equipment/<type>/
  <type>.ts          # tRPC router (procedures)
  methods/           # individual DB operations (create, get, delete)
  schemas/           # Zod input schemas
```

`AppRouter` type is exported from `apps/api/src/routers/_app.ts` and imported by the web app via the workspace alias `@ski-blazek/api/trpc`. This gives end-to-end type safety without shipping server code to the client.

The tRPC context (`_context.ts`) loads the better-auth session per request and exposes `ctx.user` (or `null`). `protectedProcedure` rejects requests without a user (`UNAUTHORIZED`); `publicProcedure` carries Sentry's tRPC middleware, so every procedure is covered. A `loggedProcedure` middleware exists in `_middleware.ts` for timing.

### Auth — better-auth

Auth is handled by [better-auth](https://better-auth.com), mounted at `/api/auth/*splat` on the Express server.

- **Server**: `packages/auth/src/index.ts` exports `createAuth()` — called in `apps/api/src/auth.ts`
- **Client**: `packages/auth/src/client.ts` exports `createAuth()` (different signature) — called in `apps/web/src/lib/auth.ts` as `authClient`
- Import paths differ: server uses `@ski-blazek/auth`, client uses `@ski-blazek/auth/client`

Session is fetched globally in the root route's `beforeLoad` via `authClient.getSession()` and injected into TanStack Router context. The `_authenticated.tsx` layout route reads `context.user` and redirects to `/` if absent.

### Database — Prisma with multi-file schema

Schema files live in `packages/database/prisma/`:

- `schema.prisma` — generator + datasource config only
- `auth.prisma` — User, Session, Account, Verification (managed by better-auth)
- `equipment.prisma` — Ski, Snowboard, Helmet, SkiBoot, SnowboardBoot

Generated client outputs to `packages/database/generated/prisma/`. The `@prisma/adapter-pg` driver adapter is used (not the default Prisma driver). `DATABASE_URL` must be set before any Prisma operation.

### Web routing — TanStack Router (file-based)

Routes are in `apps/web/src/routes/`. **`routeTree.gen.ts` is auto-generated — never edit it manually.**

- `__root.tsx` — loads session, wraps app in `ThemeProvider` + `TooltipProvider`
- `_authenticated.tsx` — layout route with sidebar; guards all child routes
- `_authenticated/equipment/*.tsx` — per-equipment-type pages

### UI components

`@ski-blazek/ui` exports components via named export paths:

```ts
import { Button } from '@ski-blazek/ui/components/button'
import { cn } from '@ski-blazek/ui/lib/utils'
```

Uses Tailwind v4 (configured via `@tailwindcss/vite` plugin, not PostCSS config file). Shared styles are in `packages/tailwind-config/shared-styles.css`.

### Tests — Vitest in `apps/api`

Integration tests only, no mocks: `appRouter.createCaller` with a fake logged-in user, against the real test database. Test files sit next to the router they cover (`routers/<domain>/<domain>.test.ts`); shared setup lives in `apps/api/test/` — `helpers.ts` has the `caller` and `createTestReservation(people)`. Files run one at a time because they share one database.

### Monitoring — Sentry

Production only: the API starts Sentry only when `SENTRY_DSN` is set and the web only when `VITE_SENTRY_DSN` is set, and both are set only in Railway production. Dev and tests send nothing, without mocks or special code paths. Projects `ski-blazek-api` and `ski-blazek-web` live in the `david-stafa` org (EU region).

- What may be sent is set by `docs/adr/0002-no-customer-data-or-credentials-in-sentry.md`: no customer data or credentials, staff id and name only.
- API: `src/instrument.ts` is a separate tsup entry loaded with `node --import` (see the `start` script). The report rule is `shouldReportToSentry` in `src/lib/` (a tRPC error only for `INTERNAL_SERVER_ERROR`, any other error always).
- Web: `src/lib/sentry.ts`, called from `main.tsx`. It drops `TRPCClientError`, because the API reports those failures itself, and network blips (`ignoreErrors`). Session replay is off, because it would send customer details from page addresses.
- Source maps are uploaded at build time when `SENTRY_AUTH_TOKEN` is set, and never left in `dist`. Without the token the build only warns. Web: the Sentry Vite plugin (`sourcemaps.delete`). API: `scripts/upload-sourcemaps.sh` after tsup, because the Sentry esbuild plugin can't upload under tsup (tsup writes `dist` after esbuild's plugins finish). The release is `RAILWAY_GIT_COMMIT_SHA`.
- The env vars are declared in `turbo.json` (`build`: `VITE_SENTRY_DSN`, `SENTRY_AUTH_TOKEN`, `RAILWAY_GIT_COMMIT_SHA`; `dev`: `SENTRY_DSN`).

### Build pipeline

Turbo ensures `db:generate` runs before any `build`. The API is bundled with `tsup` (ESM output to `dist/`). The web is bundled with Vite.

## Agent skills

### Issue tracker

Issues live in Linear (team "My workspace", project "Ski Blažek", `MY-xx` IDs), accessed via the Linear MCP tools. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
