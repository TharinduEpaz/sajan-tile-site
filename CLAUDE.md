# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

The Astro project lives in `small-business-starter/`, not the repo root. Run all commands from that directory.

```
floor-tiles-site/
└── small-business-starter/   ← all package.json, src/, config lives here
```

## Commands

Uses **pnpm exclusively**. `npm install` or `yarn` will create a conflicting lockfile — the `.cursor/rules/project-tooling.mdc` explicitly forbids them.

```bash
pnpm install                # install deps
pnpm run dev                # dev server at http://localhost:4321
pnpm run build              # production build → ./dist/
pnpm run preview            # preview the built site
pnpm run astro check        # typecheck .astro files
pnpm test                   # Playwright tests (runs build + preview first, ~2min cold)
pnpm test:ui                # Playwright UI mode
pnpm test:perf              # just the performance spec
pnpm exec playwright test tests/homepage.spec.ts   # single spec
pnpm exec playwright test -g "has correct page title"  # single test by name
```

Node 22.12.0+ is required (Astro 6 dropped Node 18/20). The playwright config runs `pnpm build && pnpm preview` as its `webServer` — tests always hit the built output, not `dev`.

## Architecture

### The two-file customization rule

All client-specific content lives in exactly two files. Never hardcode business info in components.

- **`src/config/brand.ts`** — visual identity (name, tagline, colors, fonts, radius). Type `Brand`.
- **`src/data/client.ts`** — business data (phone, email, address, socials, license, domain). Type `Client`.

Header/Footer/Contact/BaseLayout/SEO all import from these. If you need to add a new field, add it to the right file and import it — don't pass it through props.

### Brand tokens cascade into three places that must stay in sync

1. `src/config/brand.ts` — source of truth for humans
2. `src/styles/theme.css` — `@theme { }` block — the values Tailwind actually reads
3. `astro.config.mjs` — `fonts: [...]` array — what Astro downloads at build time

Changing a color requires updating (1) and (2). Changing a font requires updating (1), (3), and the `@theme inline` fallback chain in (2). The `cssVariable` names (`--font-body`, `--font-display`) must match between astro.config and theme.css.

### Tailwind v4 class conventions

Tokens in `@theme` auto-generate canonical utility classes. **Always prefer the canonical class** — never the `(--var)` shorthand for tokens that are in `@theme`:

```astro
<div class="bg-primary text-text-muted rounded-md">   <!-- ✅ -->
<div class="bg-(--color-primary)">                    <!-- ❌ for @theme tokens -->
```

Use `(--var)` shorthand only for runtime/non-`@theme` variables. In `<style>` blocks always use `var(--x)` — the `(--x)` shorthand is for class attributes only.

**Gradients renamed in v4:** use `bg-linear-to-b` (not `bg-gradient-to-b`). `from-*`/`via-*`/`to-*` stops are unchanged.

Full token→class table is in `.cursor/rules/tailwind-v4-classes.mdc`.

### Zero-JS by default

The only interactive island in the template is the dark mode toggle. New interactivity must use explicit `client:*` directives — don't introduce a framework runtime casually.

### Dark mode

- Strategy: `class="dark-mode"` on `<html>`, driven by `localStorage` + `prefers-color-scheme`.
- FOUC-prevention inline script lives at the top of `<head>` in `BaseLayout.astro` — it must run before any stylesheet.
- Use `dark:` variant in markup.

### Content collections (Astro 6)

- Config lives at `src/content.config.ts` (root of `src/`, NOT `src/content/config.ts` — the legacy path is a build error in Astro 6).
- Import Zod from `"astro/zod"`, NOT from `"astro:content"`.
- Blog entries use `post.id` (not `post.slug` — legacy API).
- `render(post)` is a standalone import from `"astro:content"`, not a method on the entry.

### Image strategy

- Always `<Image />` from `astro:assets`, never plain `<img>`.
- Local images go in `src/assets/images/{hero,about,gallery}/`. Astro optimizes them (AVIF/WebP/srcset).
- Use `layout="constrained" | "full-width" | "fixed"` (the old `fit` prop was removed in Astro 6).
- Hero/LCP images: `loading="eager" fetchpriority="high"`.
- **Gallery is auto-discovered** via `import.meta.glob` in `src/config/images.ts` — drop files into `src/assets/images/gallery/` and the filename becomes the alt text. No code edits needed.

### Netlify Forms

Contact form at `src/pages/contact/index.astro`. Required elements that must not be removed:
- `data-netlify="true"` on `<form>`
- `<input type="hidden" name="form-name" value="contact">`
- Honeypot field (`netlify-honeypot="bot-field"` + matching hidden input) — required per Netlify MCP rules
- `action="/contact/success"` → `src/pages/contact/success.astro`

Form detection happens at build time when Netlify scans the static HTML. No backend code runs.

### View Transitions

`<ClientRouter />` (Astro 6 rename of `ViewTransitions`) is in `BaseLayout.astro`. Astro 6 **removed** the `TRANSITION_*` constant exports from `astro:transitions/client` — use string event names directly (`"astro:page-load"`, `"astro:after-swap"`).

## Before deploy to a new domain

Update the domain in three places:
1. `src/data/client.ts` → `domain`
2. `src/config/brand.ts` → `url`
3. `astro.config.mjs` → `site`

## Further reading

`.cursor/rules/` contains detailed, scoped rule files:
- `TEMPLATE-SPEC.md` — full template spec (exhaustive Astro 6 reference)
- `astro-patterns.mdc` — component/page patterns
- `brand-theming.mdc` — brand + theming architecture
- `tailwind-v4-classes.mdc` — class syntax rules and token table
- `project-tooling.mdc` — pnpm/git/netlify conventions
