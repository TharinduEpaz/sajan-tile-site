/**
 * ─────────────────────────────────────────────────────────────────────────────
 * CLIENT DATA
 * ─────────────────────────────────────────────────────────────────────────────
 * Business-specific copy: name, phone, email, address, socials.
 * Imported by Header, Footer, Contact page, and Head/SEO components.
 *
 * No component should hardcode a business name or phone number —
 * everything comes from this file or brand.ts.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const client = {
  name: 'Terralux Tile Studio',
  email: 'hello@terraluxtiles.example',
  phoneForTel: '512-555-0184',
  phoneFormatted: '(512) 555-0184',
  /** Industry credential shown in header/footer as a trust signal.
   *  Set to an empty string to hide it. */
  license: 'ISO 13006 Certified',
  address: {
    lineOne: '417 Stonebridge Avenue',
    lineTwo: 'Showroom Suite 2',
    city: 'Austin',
    state: 'TX',
    zip: '78704',
    country: 'US',
    mapLink: 'https://maps.app.goo.gl/example-terralux',
  },
  socials: {
    facebook: 'https://www.facebook.com/terraluxtiles',
    instagram: 'https://www.instagram.com/terraluxtiles',
    google: 'https://www.google.com/maps/place/terralux',
  },
  domain: 'https://www.terraluxtiles.example',
} as const;

export type Client = typeof client;
