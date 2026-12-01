import { COVERAGE, FAQ, HERO, HOME_VISIT, PARTNERS, PROCESS, PROGRAMS, SERVICES, STANDARDS } from '@/app/content'
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/contact'
import { HERO_IMAGE, LEGAL_NAME, OG_IMAGE, PAGE_MODIFIED, PAGE_PUBLISHED, SEO_DESCRIPTION, SEO_TITLE, SERVICE_AREAS, SITE_NAME, SITE_URL } from '@/lib/site'

const ORG_ID = `${SITE_URL}/#organization`
const SITE_ID = `${SITE_URL}/#website`
const PAGE_ID = `${SITE_URL}/#webpage`
const VISIT_ID = `${SITE_URL}/#the-visit`
const AREA = SERVICE_AREAS.map(({ name }) => ({ '@type': 'State', name }))

function imageObject({ url, width, height, alt }) {
  return { '@type': 'ImageObject', url, width, height, caption: alt }
}

function service(name, description, url) {
  return {
    '@type': 'Service',
    name,
    description,
    serviceType: 'Mobile phlebotomy',
    url,
    provider: { '@id': ORG_ID },
    areaServed: AREA,
  }
}

/** Homepage entities reflect the services and coverage visible to visitors. */
export function structuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: SITE_NAME,
        legalName: LEGAL_NAME,
        url: `${SITE_URL}/`,
        telephone: PHONE_HREF.slice(4),
        description: SEO_DESCRIPTION,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/burdier-logo.webp`, width: 204, height: 276 },
        image: OG_IMAGE.url,
        areaServed: AREA,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Mobile phlebotomy services',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@id': VISIT_ID } },
            ...SERVICES.rows.map(({ title, body }) => ({
              '@type': 'Offer',
              itemOffered: service(title, body, `${SITE_URL}/#services`),
            })),
          ],
        },
      },
      {
        ...service('At-home blood draws', HERO.lede, VISIT_ID),
        '@id': VISIT_ID,
      },
      {
        '@type': 'WebSite',
        '@id': SITE_ID,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: 'en-US',
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'WebPage',
        '@id': PAGE_ID,
        url: `${SITE_URL}/`,
        name: SEO_TITLE,
        description: SEO_DESCRIPTION,
        inLanguage: 'en-US',
        datePublished: PAGE_PUBLISHED,
        dateModified: PAGE_MODIFIED,
        isPartOf: { '@id': SITE_ID },
        about: { '@id': ORG_ID },
        primaryImageOfPage: imageObject(OG_IMAGE),
        image: [imageObject(OG_IMAGE), imageObject(HERO_IMAGE)],
        mainEntity: { '@id': VISIT_ID },
        potentialAction: [
          { '@type': 'CommunicateAction', name: 'Request a home visit', target: `${SITE_URL}/#contact` },
          { '@type': 'CommunicateAction', name: 'Request an organization proposal', target: `${SITE_URL}/#services` },
        ],
      },
    ],
  }
}

export function StructuredData() {
  const json = JSON.stringify(structuredData()).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

function partnerServices() {
  return SERVICES.rows.map(({ title, body }) => `- **${title}:** ${body}`).join('\n')
}

export function llmsIndex() {
  return `# ${SITE_NAME}

> ${SEO_DESCRIPTION}

${HERO.lede}

- [At-home blood draws](${VISIT_ID}): ${HOME_VISIT.lede}
- [Service area](${SITE_URL}/#coverage): ${SERVICE_AREAS.map(({ name }) => name).join(', ')}.
- [Request a home visit](${SITE_URL}/#contact) or call ${PHONE_DISPLAY}.
- [Full page content](${SITE_URL}/llms-full.txt)

## For healthcare and organizations

${PARTNERS.lede}

${partnerServices()}

[Explore partner services](${SITE_URL}/#services)
`
}

export function llmsFull() {
  return `${llmsIndex()}
## The home visit

${HOME_VISIT.steps.map(({ label, body }, index) => `${index + 1}. **${label}:** ${body}`).join('\n')}

## Service area

${COVERAGE.body}

## Frequently asked questions

${FAQ.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n')}

## Collection process

${PROCESS.steps.map(({ title, body }, index) => `${index + 1}. **${title}:** ${body}`).join('\n')}

## Collection standards

${STANDARDS.items.map(({ title, body }) => `- **${title}:** ${body}`).join('\n')}

## Programs and recurring visits

${PROGRAMS.plans.map(({ name, bestFor, items }) => `### ${name}\n\n${bestFor}\n\n${items.map((item) => `- ${item}`).join('\n')}`).join('\n\n')}
`
}
