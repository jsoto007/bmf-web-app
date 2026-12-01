import Image from 'next/image'
import homeVisit from '../../public/home-visit.jpg'
import visitDetails from '../../public/visit-details.jpg'
import logo from '../../public/burdier-logo.webp'
import BookingProvider, { BookingButton } from './components/Booking'
import HomeIcon, { HomeIcons } from './components/HomeIcon'
import { MobileNavigation, ScrollMotion, VisitTabs } from './components/HomeInteractions'
import { COVERAGE, FAQ, HERO, HOME_VISIT, NAV_LINKS, PARTNERS, PROCESS, PROGRAMS, SERVICES, STANDARDS } from './content'
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/contact'
import { HERO_IMAGE, LEGAL_NAME, SERVICE_AREAS } from '@/lib/site'
import { StructuredData } from '@/lib/seo'

export default function Home() {
  return (
    <BookingProvider>
      <HomeIcons />
      <header className="site-header">
        <div className="shell header-inner">
          <Brand label="Burdier Mobile Phlebotomy home" />
          <MobileNavigation />
        </div>
      </header>
      <main id="main">
        <Hero />
        <Visit />
        <Coverage />
        <Questions />
        <Partners />
        <section id="contact" className="closing" aria-labelledby="closing-title">
          <div className="shell closing-inner">
            <h2 id="closing-title" data-reveal>You stay home.<br /><em>We’ll come to you.</em></h2>
            <div className="closing-actions" data-reveal>
              <BookingButton className="button button-coral">Book a home visit</BookingButton>
              <a className="button button-glass" href={PHONE_HREF}><HomeIcon name="phone" /> Call Burdier</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ScrollMotion />
      <StructuredData />
    </BookingProvider>
  )
}

function Brand({ label }) {
  return (
    <a className="brand" href="#top" aria-label={label}>
      <Image src={logo} width={33} height={44} alt="" />
      <span><strong>Burdier</strong><small>Mobile Phlebotomy</small></span>
    </a>
  )
}

function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-orbit" aria-hidden="true" />
        <div className="hero-lens" aria-hidden="true" />
        <div className="shell hero-inner">
          <div className="hero-content">
            <p className="eyebrow hero-tag"><HomeIcon name="home" /> {HERO.kicker}</p>
            <h1 id="hero-title"><span className="headline-line">{HERO.title[0]}</span>{' '}<em className="headline-line">{HERO.title[1]}</em></h1>
            <p className="hero-description">{HERO.lede}</p>
            <div className="hero-actions">
              <BookingButton className="button button-coral">Book a home visit</BookingButton>
              <a className="button button-glass" href="#the-visit">See what to expect</a>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-frame">
              <Image src={homeVisit} alt={HERO_IMAGE.alt} sizes="(max-width: 580px) 90vw, (max-width: 780px) 515px, (max-width: 1570px) 45vw, 700px" preload />
            </div>
            <BookingButton className="hero-caption" recipient="Someone I care for"><span className="caption-icon"><HomeIcon name="heart" /></span><strong>Book for a loved one</strong></BookingButton>
          </div>
        </div>
      </section>
      <div className="trust-band">
        <ul className="shell trust-list">
          <li data-reveal><HomeIcon name="home" /> No travel or waiting room</li>
          <li data-reveal><HomeIcon name="shield" /><a className="trust-standards" href="#standards" aria-label="Certified phlebotomists and collection standards">Certified phlebotomists</a></li>
          <li data-reveal><HomeIcon name="calendar" /> Flexible scheduling</li>
        </ul>
      </div>
    </>
  )
}

function Visit() {
  return (
    <section className="section shell visit" id="the-visit" aria-labelledby="visit-title">
      <div className="section-intro visit-intro" data-reveal>
        <p className="eyebrow">The home visit</p>
        <h2 id="visit-title">{HOME_VISIT.title}</h2>
        <p>{HOME_VISIT.lede}</p>
      </div>
      <div className="visit-layout">
        <div className="visit-photo" data-reveal="image">
          <Image src={visitDetails} alt="A phlebotomist’s visit bag next to a chair in a living room" sizes="(max-width: 780px) 90vw, (max-width: 1570px) 45vw, 700px" />
        </div>
        <div className="visit-steps" data-reveal>
          <VisitTabs items={HOME_VISIT.steps} />
        </div>
      </div>
    </section>
  )
}

function Coverage() {
  const items = SERVICE_AREAS.map(({ code, name }) => ({ code, label: name, title: `Home visits in ${name}`, body: COVERAGE.body, icon: 'pin' }))
  return (
    <section className="coverage" id="coverage" aria-labelledby="coverage-title">
      <div className="shell coverage-inner">
        <div className="section-intro" data-reveal>
          <p className="eyebrow">Service area</p>
          <h2 id="coverage-title">{COVERAGE.title[0]}<br />{COVERAGE.title[1]}</h2>
          <p>{COVERAGE.lede}</p>
        </div>
        <div className="coverage-card" data-reveal><VisitTabs items={items} area /></div>
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section className="section shell faq-layout" id="faq" aria-labelledby="faq-title">
      <div className="section-intro" data-reveal>
        <p className="eyebrow">Frequently asked questions</p>
        <h2 id="faq-title">Before we knock.</h2>
        <p>Want to talk it through? Give us a call.</p>
        <a className="text-button" href={PHONE_HREF}><HomeIcon name="phone" /> {PHONE_DISPLAY}</a>
      </div>
      <div className="faq-list">
        {FAQ.map(({ question, answer }) => {
          const [before, after] = answer.split(PHONE_DISPLAY)
          return (
            <details key={question} data-reveal>
              <summary>{question}<span className="faq-symbol"><HomeIcon name="plus" /><HomeIcon name="minus" /></span></summary>
              <div className="faq-answer">{before}{after !== undefined && <><a href={PHONE_HREF}>{PHONE_DISPLAY}</a>{after}</>}</div>
            </details>
          )
        })}
      </div>
    </section>
  )
}

function Partners() {
  return (
    <section className="shell partner-section" id="partners" aria-labelledby="partners-title">
      <div className="partner-card" data-reveal>
        <div>
          <p className="eyebrow">For healthcare and organizations</p>
          <h2 id="partners-title">{PARTNERS.title}</h2>
          <p>{PARTNERS.lede}</p>
        </div>
        <details id="services" className="partner-details">
          <summary className="button button-outline">Explore partner services <HomeIcon name="plus" /></summary>
          <ul className="partner-services">
            {SERVICES.rows.map(({ title, body }) => <li key={title}><strong>{title}</strong><span>{body}</span></li>)}
          </ul>
          <PartnerInfo id="process" title="Collection process" items={PROCESS.steps} />
          <PartnerInfo id="standards" title="Collection standards" items={STANDARDS.items} />
          <PartnerInfo id="engage" title="Programs and recurring visits" items={PROGRAMS.plans.map(({ name, bestFor, items }) => ({ title: name, body: bestFor, bullets: items }))} />
          <BookingButton className="text-button" mode="org">Contact Burdier about a program</BookingButton>
        </details>
      </div>
    </section>
  )
}

function PartnerInfo({ id, title, items }) {
  return (
    <details id={id} className="partner-info">
      <summary>{title}</summary>
      <div>{items.map(({ title: heading, body, bullets }) => (
        <div key={heading}>
          <h3>{heading}</h3>
          <p>{body}</p>
          {bullets && <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
        </div>
      ))}</div>
    </details>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <Brand label="Burdier Mobile Phlebotomy back to top" />
          <nav aria-label="Footer navigation">{NAV_LINKS.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}</nav>
          <a className="footer-phone" href={PHONE_HREF}>{PHONE_DISPLAY}</a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {LEGAL_NAME}</span><span>Serving the New York Tri-State Area</span></div>
      </div>
    </footer>
  )
}
