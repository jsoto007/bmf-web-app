import { SEO_DESCRIPTION, SITE_NAME } from '@/lib/site'

export default function manifest() {
  return {
    name: SITE_NAME,
    short_name: 'Burdier',
    description: SEO_DESCRIPTION,
    start_url: '/',
    display: 'browser',
    background_color: '#faf8f2',
    theme_color: '#102c2c',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  }
}
