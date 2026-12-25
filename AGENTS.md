<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you kno
This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Hermione client

Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + shadcn/ui. Single app, no monorepo, no CI, no test runner.

## Commands

- `npm run dev` / `npm run build` / `npm run start` — npm is the package manager (package-lock.json).
- `npm run lint` — ESLint 9 flat config (`eslint.config.mjs`), no args needed. **Currently exits 1**: two pre-existing `react-hooks/set-state-in-effect` errors in shadcn's `src/components/ui/carousel.tsx` and `src/hooks/use-mobile.ts`, plus an unused-import warning in `src/app/page.tsx`. Don't mistake these for regressions you caused.
- No typecheck script: run `npx tsc --noEmit`. It needs generated `.next/types` (e.g. the `LayoutProps<"/">` global used by `layout.tsx`), so run `npm run build` or start `next dev` at least once first.
- Verification order: `npm run lint` → `npx tsc --noEmit` → `npm run build`.

## Architecture

- Entry points: `src/app/layout.tsx` (root layout; wraps app in `TooltipProvider` — tooltip components require this context) and `src/app/page.tsx`. Path alias `@/*` → `src/*`.
- `next.config.ts` enables non-default Next 16 features: `cacheComponents` (cache-first rendering — async data needs Suspense/`use cache` boundaries; see `node_modules/next/dist/docs/`), `partialPrefetching`, and `reactCompiler: true` (React Compiler via `babel-plugin-react-compiler`).
- Tailwind 4 is CSS-first: there is no `tailwind.config`. Theme/layers live in `src/app/globals.css`, which imports `tailwindcss`, `tw-animate-css`, and `shadcn/tailwind.css`. CSS is processed by the `@tailwindcss/turbopack` loader rule in `next.config.ts` — keep builds on Turbopack (the Next 16 default).

## shadcn/ui

- Config: `components.json`, style `base-nova`, empty custom registries. Components are vendored (editable) copies in `src/components/ui/` — `npm run build` won't regenerate them.
- Add components with `npx shadcn add <name>`; edit existing ones directly, keeping the `cn()` + CVA conventions in `src/lib/utils.ts`.

## Code highlighting

- `src/lib/highlighter.tsx` builds a shiki core highlighter with the JS regex engine and lazy per-language imports. **New languages must be added to its `languages` map** (plus `aliases` if needed) or highlighting returns null.
- `src/hooks/use-highlighted-code.ts` incrementally re-tokenizes only completed lines of streaming code; pass the returned grammar `state` through when extending it.
