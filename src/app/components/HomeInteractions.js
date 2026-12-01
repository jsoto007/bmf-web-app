'use client'

import { useEffect, useRef, useState } from 'react'
import { NAV_LINKS } from '../content'
import { BookingButton } from './Booking'
import HomeIcon from './HomeIcon'

export function MobileNavigation() {
  const [open, setOpen] = useState(false)
  const headerControls = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    function closeOnEscape(event) {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    function closeOnOutsideClick(event) {
      if (!headerControls.current.closest('header').contains(event.target)) setOpen(false)
    }
    const wide = matchMedia('(min-width: 781px)')
    function closeOnResize(event) {
      if (event.matches) setOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('click', closeOnOutsideClick)
    wide.addEventListener('change', closeOnResize)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('click', closeOnOutsideClick)
      wide.removeEventListener('change', closeOnResize)
    }
  }, [open])

  return (
    <>
      <button ref={toggle} type="button" className="icon-button menu-toggle" aria-controls="primary-nav" aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}><HomeIcon name={open ? 'close' : 'menu'} /></button>
      <nav ref={headerControls} className="main-nav" id="primary-nav" data-open={open ? '' : undefined} aria-label="Main navigation">
        {NAV_LINKS.map(({ label, href }) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <BookingButton className="button button-coral header-book" aria-label="Book a home visit" onClick={() => setOpen(false)}><span className="book-label">Book a home visit</span><span className="book-label-compact" aria-hidden="true">Book a visit</span></BookingButton>
    </>
  )
}

export function VisitTabs({ items, area = false }) {
  const [selected, setSelected] = useState(0)
  const tabs = useRef([])
  const id = area ? 'area' : 'visit'

  function keydown(event, index) {
    const destinations = {
      ArrowLeft: (index - 1 + items.length) % items.length,
      ArrowRight: (index + 1) % items.length,
      Home: 0,
      End: items.length - 1,
    }
    if (!Object.hasOwn(destinations, event.key)) return
    event.preventDefault()
    const next = destinations[event.key]
    setSelected(next)
    tabs.current[next]?.focus()
  }

  return (
    <>
      <div className={`segmented ${area ? 'state-select' : 'step-select'}`} role="tablist" aria-label={area ? 'Service area states' : 'Home visit steps'} style={{ '--active-tab': selected }}>
        {items.map(({ label }, index) => (
          <button key={label} ref={(element) => { tabs.current[index] = element }} id={`${id}-tab-${index}`} type="button" role="tab" aria-selected={selected === index} aria-controls={`${id}-panel-${index}`} tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)} onKeyDown={(event) => keydown(event, index)}>
            {!area && <span>{index + 1}. </span>}{label}
          </button>
        ))}
      </div>
      {items.map(({ label, title, icon, body }, index) => (
        <div key={label} className={area ? 'area-panel' : 'visit-panel'} id={`${id}-panel-${index}`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} tabIndex={0} hidden={selected !== index}>
          <span className="section-icon"><HomeIcon name={icon} /></span>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
      ))}
      {area ? (
        <BookingButton className="button button-dark coverage-cta" state={items[selected].code}>Book a {items[selected].label} visit</BookingButton>
      ) : (
        <BookingButton className="text-button">Plan a home visit <HomeIcon name="calendar" /></BookingButton>
      )}
    </>
  )
}

export function ScrollMotion() {
  useEffect(() => {
    const root = document.documentElement
    const hero = document.querySelector('.hero')
    const coverage = document.querySelector('.coverage')
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let frame = 0
    let observer

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in-view')
          observer.unobserve(entry.target)
        }
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 })
      document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
      root.classList.add('has-scroll-reveals')
    }

    function updateDepth() {
      frame = 0
      const heroBounds = hero.getBoundingClientRect()
      const coverageBounds = coverage.getBoundingClientRect()
      const viewport = window.innerHeight
      const heroDepth = Math.max(0, Math.min(1, -heroBounds.top / heroBounds.height))
      const coverageDepth = Math.max(0, Math.min(1, (viewport - coverageBounds.top) / (viewport + coverageBounds.height)))
      hero.style.setProperty('--hero-scroll', heroDepth.toFixed(3))
      coverage.style.setProperty('--coverage-scroll', coverageDepth.toFixed(3))
    }

    function queueDepth() {
      if (!frame && motion.matches) frame = requestAnimationFrame(updateDepth)
    }

    function openPartnerAnchor() {
      const id = window.location.hash.slice(1)
      if (!['services', 'process', 'standards', 'engage'].includes(id)) return
      const target = document.getElementById(id)
      for (let details = target?.closest('details'); details; details = details.parentElement.closest('details')) {
        details.open = true
      }
      target?.scrollIntoView()
    }

    window.addEventListener('scroll', queueDepth, { passive: true })
    window.addEventListener('resize', queueDepth)
    window.addEventListener('hashchange', openPartnerAnchor)
    motion.addEventListener('change', queueDepth)
    queueDepth()
    openPartnerAnchor()

    return () => {
      observer?.disconnect()
      root.classList.remove('has-scroll-reveals')
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queueDepth)
      window.removeEventListener('resize', queueDepth)
      window.removeEventListener('hashchange', openPartnerAnchor)
      motion.removeEventListener('change', queueDepth)
    }
  }, [])
  return null
}
