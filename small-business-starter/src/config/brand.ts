/**
 * ─────────────────────────────────────────────────────────────────────────────
 * BRAND CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 * Single file to edit when adapting the theme for a new client.
 *
 * Colors flow into  → src/styles/theme.css  (CSS custom properties)
 * Fonts flow into   → astro.config.mjs      (Astro 6 built-in font optimizer)
 * Meta flows into   → src/layouts/BaseLayout.astro
 *
 * Color format: use hex (#1a1a2e) or CSS color values.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const brand = {
  // ── Site Identity ──────────────────────────────────────────────────────────
  name: 'Terralux Tile Studio',
  tagline: 'Floors that tell your story.',
  description:
    'Premium European porcelain, marble, and stone tiles for discerning homes and commercial spaces. Design consultation, full-range showroom, and nationwide delivery.',
  url: 'https://www.terraluxtiles.example',
  locale: 'en_US',

  // ── Fonts ──────────────────────────────────────────────────────────────────
  // To swap fonts: change the `name` values here AND update astro.config.mjs
  // to match (both must stay in sync so Astro can optimise the correct files).
  fonts: {
    body: 'Inter',
    display: 'Oswald',
  },

  // ── Colour Palette ─────────────────────────────────────────────────────────
  // Warm, stone-inspired palette — deep charcoal primary with a terracotta
  // accent to reflect the Italian tile aesthetic.
  colors: {
    primary:      '#2B2320',
    primaryLight: '#6B4F3F',
    primaryFg:    '#FDFBF7',

    accent:       '#B4613C',
    accentFg:     '#FFFFFF',

    background:   '#FDFBF7',
    surface:      '#F3EDE3',
    border:       '#E2D7C3',

    text:         '#2B2320',
    textMuted:    '#6B5D52',

    dark:         '#1A1513',
    darkSurface:  '#2B2320',
  },

  // ── Border radius ──────────────────────────────────────────────────────────
  radius: {
    sm:   '0.375rem',
    md:   '0.625rem',
    lg:   '1rem',
    full: '9999px',
  },
} as const;

export type Brand = typeof brand;
