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
  name: 'PRIMESTONE',
  email: 'info@primestone.lk',
  phoneForTel: '+94712783296',
  phoneFormatted: '+94 71 278 3296',
  /** Optional second contact number. Shown in Footer and Contact page
   *  alongside the primary. Set to an empty string to hide it. */
  phoneSecondaryForTel: '+94718181423',
  phoneSecondaryFormatted: '+94 71 818 1423',
  /** Industry credential shown in header/footer as a trust signal.
   *  Set to an empty string to hide it. */
  license: 'ISO 13006 Certified',
  address: {
    lineOne: '',
    lineTwo: '',
    city: 'Horana',
    state: 'Western Province',
    zip: '',
    country: 'LK',
    mapLink: 'https://maps.app.goo.gl/ViCyENa3eHPDB7yy7',
  },
  socials: {
    facebook: 'https://www.facebook.com/primestone',
    instagram: 'https://www.instagram.com/primestone',
    google: 'https://maps.app.goo.gl/ViCyENa3eHPDB7yy7',
  },
  domain: 'https://primestone.lk',
} as const;

export type Client = typeof client;
