/** Shared business identity for the website and its search metadata. */
export const SITE_URL = 'https://burdiermobilephlebotomy.com'
export const SITE_NAME = 'Burdier Mobile Phlebotomy'
export const LEGAL_NAME = 'Burdier Mobile Phlebotomy Corp.'
export const SEO_TITLE = 'Burdier Mobile Phlebotomy | Home Blood Draws in NY, NJ & CT'
export const SEO_DESCRIPTION =
  'Book an at-home blood draw with a certified mobile phlebotomist in New York, New Jersey, or Connecticut. Burdier comes to you and delivers samples to your lab.'

// Bump PAGE_MODIFIED when the homepage content changes.
export const PAGE_PUBLISHED = '2026-10-01'
export const PAGE_MODIFIED = '2026-11-30'

export const SERVICE_AREAS = [
  { code: 'NY', name: 'New York' },
  { code: 'NJ', name: 'New Jersey' },
  { code: 'CT', name: 'Connecticut' },
]

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: 'A mobile phlebotomist speaks with a patient in a sunlit living room.',
}

export const HERO_IMAGE = {
  url: `${SITE_URL}/home-visit.jpg`,
  width: 1440,
  height: 960,
  alt: 'A phlebotomist and an older patient talking before an at-home blood draw',
}
