# Bapana

All-in-one AI travel planning. Itinerary, expenses, logistics — in one app.

This is the v0 monorepo. Boring stack, single deployable, ship fast.

## Stack decision (v0)

| Choice          | Pick                                                           | Why                                                                                        |
| --------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Form factor     | **Web**                                                        | Fastest to ship and to share. Mobile/native comes after we know what people actually want. |
| Language        | **TypeScript**                                                 | One language across UI + API + DB layer. Strict mode on.                                   |
| App             | **Next.js 15 (App Router) + React 19**                         | One process serves UI and API routes. Zero-config Vercel deploy.                           |
| Database        | **Postgres** (Neon serverless)                                 | Boring, transactional, scales. Free tier covers v0. Branching for previews.                |
| ORM             | TBD (Drizzle leaning) — added when first persisted model lands | No ORM yet. Don't pre-pick before there's a schema to model.                               |
| Package manager | **pnpm**                                                       | Faster installs, strict deps.                                                              |
| Lint/format     | **ESLint (next/typescript) + Prettier**                        | Default, opinionated, fast.                                                                |
| Tests           | **Vitest**                                                     | Fits TS, faster than Jest, used for unit + light integration.                              |
| CI              | **GitHub Actions**                                             | Lint + typecheck + test + build on every PR.                                               |
| Deploy          | **Vercel**                                                     | Zero-config Next.js, preview URLs per PR, edge for `/api/health`.                          |
| Hosting one app | One repo, one app, one DB                                      | Per founding-engineer principles. Split when pain forces it.                               |

Things explicitly **not** in v0:

- No k8s, no microservices, no monorepo workspaces yet.
- No mobile shell yet (we'll add Expo or React Native when web has product–market signal).
- No custom auth — will use a managed provider when auth lands.

## Local dev

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm test         # vitest
pnpm typecheck
pnpm lint
pnpm format       # write
pnpm format:check # CI mode
pnpm build        # next build
```

Node 22.x (`.nvmrc`). pnpm 10.x.

## What's in here

- `src/app/` — Next.js App Router. `page.tsx` is the placeholder home. `api/health/route.ts` is the deploy heartbeat.
- `src/lib/` — pure logic shared across routes/components. `money.ts` is the cents-based math we'll need everywhere expenses show up.
- `tests/` — Vitest unit tests. Run with `pnpm test`.
- `.github/workflows/ci.yml` — lint + typecheck + test + build on PRs to `main`.

## CI

GitHub Actions runs on every PR and on `main`:

1. `pnpm install --frozen-lockfile`
2. `pnpm format:check`
3. `pnpm lint`
4. `pnpm typecheck`
5. `pnpm test`
6. `pnpm build`

A red signal on any step blocks the merge.

## Deploy

Vercel, connected to this GitHub repo:

- `main` → production URL.
- Every PR → automatic preview URL.

Health endpoint: `/api/health` (edge runtime).

## Decisions log

We do not write ADRs. Decisions live in this README and in PR/issue comments.
