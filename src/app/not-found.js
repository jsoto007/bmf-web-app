import Link from 'next/link'
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/contact'

export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main id="main" className="shell section section-intro not-found">
      <p className="eyebrow">Error 404</p>
      <h1>That page isn&apos;t here.</h1>
      <p>The address may be out of date. Visit the home page to learn about Burdier or request a home visit.</p>
      <div className="not-found-actions">
        <Link href="/" className="button button-dark">Back to the home page</Link>
        <a href={PHONE_HREF} className="button button-outline">Call {PHONE_DISPLAY}</a>
      </div>
    </main>
  )
}
