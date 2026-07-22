# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

KeyLo is a peer-to-peer vehicle rental platform UI built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS. It is currently a frontend-only prototype: there is no backend, API layer, or data persistence. Interactions that would hit a server (search, login, vehicle selection) are stubbed with local state and `console.log` calls, and screens render hardcoded mock data.

## Commands

```bash
npm run dev     # Dev server on 0.0.0.0:3000 (uses cross-env)
npm run build   # Production build (static export to out/)
npm run lint    # ESLint (next/core-web-vitals + next/typescript)
```

There is no test framework configured — no test commands exist.

## Build Configuration

- `next.config.ts` sets `output: "export"` (static site export) with `images.unoptimized: true`. Anything requiring a Node server at runtime (API routes, server actions, dynamic SSR, `next/image` optimization) will break the build — this must stay a fully static app unless the export config is deliberately changed.
- ESLint disables `@typescript-eslint/no-explicit-any`.
- TypeScript is `strict`; the `@/*` path alias maps to the repo root.
- Tailwind v3 config scans `{app,components,libs,pages,hooks}/**/*` — new top-level source directories outside those globs won't get Tailwind classes compiled.

## Architecture

- `app/` — App Router routes. Each route directory (`onboarding/`, `search/`) co-locates its page-specific components next to `page.tsx` rather than putting them in `components/`. Every component in the codebase is a client component (`'use client'`); there are no server components beyond the root layout.
- `components/` — shared components only: `ui/` primitives (`GluestackButton`, `GluestackInput`, `GlassCard`), `auth/` forms, `landing/HeroSection`, and `KeyLoLogo`.
- State is local `useState` passed down via props; there is no global state library, context, or data-fetching layer.

## UI Conventions

- Design language is "glassmorphism": gradient page backgrounds (`bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50`), `backdrop-blur`, translucent white borders, `rounded-2xl`/`rounded-3xl`, and hover scale transforms. Reuse the `ui/` primitives (variant/size props) instead of restyling raw elements.
- Icons come from Remix Icon via a CDN `@import` in `app/globals.css`, used as `<i className="ri-*-line">` elements — not a React icon package.
- Fonts (Geist, Geist Mono, Pacifico) are loaded through `next/font` in `app/layout.tsx` and exposed as CSS variables; Pacifico is used for logo/brand text.
- `@react-google-maps/api` and `recharts` are declared as dependencies but not yet actually used (`MapView` currently renders a Google Maps `<iframe>` embed).
