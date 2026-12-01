'use client'

import { cloneElement, createContext, useContext, useEffect, useRef, useState } from 'react'
import {
  EMPTY_SUBMISSION,
  MAX_LENGTH,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_OPTIONS,
  VOLUME_OPTIONS,
  sanitizeSubmission,
  validateSubmission,
} from '@/lib/contact'
import { SERVICE_AREAS } from '@/lib/site'
import HomeIcon from './HomeIcon'

const BookingContext = createContext(null)
const STEP_TITLES = ['Plan your home visit.', 'Your contact and timing.', 'Review your visit.']
const RECIPIENTS = ['Myself', 'Someone I care for']
const LOCAL_DATE = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' })

export function BookingButton({ mode = 'patient', state = '', recipient = RECIPIENTS[0], children, onClick, ...props }) {
  const open = useContext(BookingContext)
  return (
    <button {...props} type="button" aria-haspopup="dialog" onClick={(event) => {
      onClick?.(event)
      open({ mode, state, recipient }, event.currentTarget)
    }}>
      {children}
    </button>
  )
}

export default function BookingProvider({ children }) {
  const dialog = useRef(null)
  const content = useRef(null)
  const heading = useRef(null)
  const trigger = useRef(null)
  const submitting = useRef(false)
  const [request, setRequest] = useState(null)
  const [values, setValues] = useState(EMPTY_SUBMISSION)
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState('forward')
  const [status, setStatus] = useState('idle')
  const [failure, setFailure] = useState('')
  const opened = request !== null
  const organization = request?.mode === 'org'
  const complete = status === 'sent'

  useEffect(() => {
    if (!opened || !dialog.current.open) return
    content.current.scrollTop = 0
    heading.current?.focus({ preventScroll: true })
  }, [opened, step, complete])

  useEffect(() => {
    const viewport = window.visualViewport
    const modal = dialog.current
    const scrollArea = content.current
    if (!opened || !viewport) return

    let lastHeight = viewport.height

    // On-screen keyboards can shrink the visible viewport without resizing the page.
    function updateViewport() {
      const { height, offsetTop } = viewport
      modal.style.setProperty('--booking-viewport-height', `${height}px`)
      modal.style.setProperty('--booking-viewport-top', `${offsetTop}px`)

      const focused = document.activeElement
      if (height < lastHeight && scrollArea.contains(focused) && focused.matches('.booking-field :is(input, select, textarea)')) {
        const field = focused.getBoundingClientRect()
        const area = scrollArea.getBoundingClientRect()
        if (field.bottom > area.bottom - 12) scrollArea.scrollTop += field.bottom - area.bottom + 12
        else if (field.top < area.top + 12) scrollArea.scrollTop += field.top - area.top - 12
      }

      lastHeight = height
    }

    updateViewport()
    viewport.addEventListener('resize', updateViewport)
    viewport.addEventListener('scroll', updateViewport)
    return () => {
      viewport.removeEventListener('resize', updateViewport)
      viewport.removeEventListener('scroll', updateViewport)
      modal.style.removeProperty('--booking-viewport-height')
      modal.style.removeProperty('--booking-viewport-top')
    }
  }, [opened])

  function open(options, element) {
    if (dialog.current.open) return
    trigger.current = element
    setRequest({ ...options, zip: '' })
    setValues(EMPTY_SUBMISSION)
    setErrors({})
    setStep(0)
    setDirection('forward')
    setStatus('idle')
    setFailure('')
    dialog.current.showModal()
  }

  function close() {
    if (!submitting.current) dialog.current.close()
  }

  function changeStep(next) {
    setDirection(next < step ? 'back' : 'forward')
    setErrors({})
    setFailure('')
    setStep(next)
  }

  function edit(key, value, visit = false) {
    const update = visit ? setRequest : setValues
    update((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  function field(key, isRequest = false) {
    return {
      id: `contact-${key}`,
      name: key,
      value: (isRequest ? request?.[key] : values[key]) ?? '',
      onChange: (event) => edit(key, event.target.value, isRequest),
      'aria-invalid': errors[key] ? true : undefined,
      'aria-describedby': errors[key] ? `contact-${key}-error` : undefined,
      maxLength: MAX_LENGTH[key],
    }
  }

  function invalid(found) {
    setErrors(found)
    document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus()
  }

  async function submit(event) {
    event.preventDefault()
    if (!request || submitting.current || complete) return

    if (!organization && step === 0) {
      const found = {}
      if (!request.state) found.state = 'Choose your state.'
      if (!/^[0-9]{5}$/.test(request.zip)) found.zip = 'Enter a five-digit ZIP code.'
      if (Object.keys(found).length) return invalid(found)
      changeStep(1)
      return
    }

    const clean = sanitizeSubmission(organization ? values : {
      ...values,
      address: [values.address.trim(), `${request.state} ${request.zip}`].filter(Boolean).join(', '),
      notes: `Visit for: ${request.recipient}`,
    })
    const found = validateSubmission(clean, request.mode)
    if (!organization && clean.date && clean.date < LOCAL_DATE.format(new Date())) {
      found.date = 'Choose today or a future date.'
    }
    if (Object.keys(found).length) return invalid(found)

    if (!organization && step === 1) {
      changeStep(2)
      return
    }

    const website = new FormData(event.currentTarget).get('website')
    submitting.current = true
    setStatus('sending')
    setFailure('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: request.mode, ...clean, website }),
      })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        if (data.fields) {
          setErrors(data.fields)
          if (!organization) {
            setDirection('back')
            setStep(1)
          }
        }
        throw new Error(data.error || 'We could not send your request right now.')
      }
      setStatus('sent')
    } catch (error) {
      setStatus('idle')
      setFailure(error.message || 'We could not send your request right now.')
    } finally {
      submitting.current = false
    }
  }

  return (
    <BookingContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="booking-dialog"
        aria-labelledby="booking-title"
        onCancel={(event) => { if (submitting.current) event.preventDefault() }}
        onClose={() => {
          if (dialog.current.open) return
          setRequest(null)
          setValues(EMPTY_SUBMISSION)
          setStatus('idle')
          setStep(0)
          trigger.current?.focus({ preventScroll: true })
        }}
      >
        <div className="dialog-top">
          <span className="eyebrow">{organization ? 'For organizations' : 'Home visit booking'}</span>
          <button type="button" className="icon-button close-dialog" onClick={close} disabled={status === 'sending'} aria-label="Close request"><HomeIcon name="close" /></button>
        </div>
        <div className="booking-content" ref={content}>
          {!organization && !complete && (
            <div className="booking-progress" aria-label="Booking progress">
              {['Visit', 'Contact', 'Review'].map((label, index) => (
                <span key={label} className={index < step ? 'is-complete' : undefined} aria-current={index === step ? 'step' : undefined}><i aria-hidden="true" />{label}</span>
              ))}
            </div>
          )}

          {complete ? (
            <div className="booking-step booking-success" role="status">
              <span className="section-icon"><HomeIcon name="check" /></span>
              <h2 id="booking-title" ref={heading} tabIndex={-1}>Request received.</h2>
              <p>{organization ? 'A Burdier coordinator will contact you to discuss your program.' : 'Burdier will call you to confirm availability and a time for your home visit.'}</p>
              <div className="dialog-actions"><button className="button button-dark" type="button" onClick={close}>Done</button></div>
            </div>
          ) : (
            <form id="booking-form" data-direction={direction} onSubmit={submit} noValidate aria-busy={status === 'sending'}>
              <div className="form-trap" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <section key={organization ? 'organization' : step} className="booking-step">
                <h2 id="booking-title" ref={heading} tabIndex={-1}>{organization ? 'Request a proposal.' : STEP_TITLES[step]}</h2>
                {organization ? (
                  <>
                    <p className="booking-note">Tell us what you need so we can plan a mobile collection program for your organization.</p>
                    <div className="booking-fields">
                      <div className="fields-row">
                        <Field field={field('name')} label="Full name" error={errors.name}><input autoComplete="name" required /></Field>
                        <Field field={field('phone')} label="Phone" error={errors.phone}><input type="tel" autoComplete="tel" required /></Field>
                      </div>
                      <div className="fields-row">
                        <Field field={field('email')} label="Work email" error={errors.email}><input type="email" autoComplete="email" required /></Field>
                        <Field field={field('organization')} label="Organization"><input autoComplete="organization" /></Field>
                      </div>
                      <div className="fields-row fields-row-services">
                        <Field field={field('service')} label="Service needed"><select>{SERVICE_OPTIONS.map((option) => <option key={option}>{option}</option>)}</select></Field>
                        <Field field={field('volume')} label="Estimated draws per month"><select>{VOLUME_OPTIONS.map((option) => <option key={option}>{option}</option>)}</select></Field>
                      </div>
                      <Field field={field('notes')} label="Tell us about the program"><textarea rows={3} /></Field>
                    </div>
                  </>
                ) : step === 0 ? (
                  <>
                    <p className="booking-note">Tell us who needs the visit and where we’ll be coming.</p>
                    <fieldset>
                      <legend>Who needs the visit?</legend>
                      <div className="radio-group">
                        {RECIPIENTS.map((recipient) => (
                          <label key={recipient}><input name="recipient" type="radio" value={recipient} checked={(request?.recipient ?? RECIPIENTS[0]) === recipient} onChange={() => edit('recipient', recipient, true)} /><span>{recipient}</span></label>
                        ))}
                      </div>
                    </fieldset>
                    <div className="fields-row">
                      <Field field={field('state', true)} label="State" error={errors.state}><select autoComplete="address-level1" required><option value="">Select state</option>{SERVICE_AREAS.map(({ code, name }) => <option key={code} value={code}>{name}</option>)}</select></Field>
                      <Field field={field('zip', true)} label="5-digit ZIP code" error={errors.zip}><input inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="e.g. 10001" required /></Field>
                    </div>
                  </>
                ) : step === 1 ? (
                  <>
                    <p className="booking-note">We’ll use your phone number to confirm service and a visit time.</p>
                    <div className="booking-fields">
                      <div className="fields-row">
                        <Field field={field('name')} label="Your full name" error={errors.name}><input autoComplete="name" required /></Field>
                        <Field field={field('phone')} label="Phone" error={errors.phone}><input type="tel" autoComplete="tel" required /></Field>
                      </div>
                      <Field field={field('date')} label="Preferred date (optional)" error={errors.date}><input type="date" min={LOCAL_DATE.format(new Date())} /></Field>
                      <Field field={field('address')} label="Street address and city (optional)"><input autoComplete="street-address" maxLength={218} /></Field>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="booking-note">Review your request before sending it to Burdier.</p>
                    <dl className="booking-summary">
                      <div><dt>Visit for</dt><dd>{request.recipient}</dd></div>
                      <div><dt>Location</dt><dd>{[values.address, `${request.state} ${request.zip}`].filter(Boolean).join(', ')}</dd></div>
                      <div><dt>Contact</dt><dd>{values.name} · {values.phone}</dd></div>
                      <div><dt>Preferred day</dt><dd>{values.date ? new Date(`${values.date}T12:00:00`).toLocaleDateString('en-US', { dateStyle: 'long' }) : 'Flexible'}</dd></div>
                    </dl>
                  </>
                )}

                {failure && <p className="form-error" role="alert">{failure}</p>}
                <div className="dialog-actions">
                  {!organization && step > 0 && <button type="button" className="button button-outline" onClick={() => changeStep(step - 1)} disabled={status === 'sending'}>Back</button>}
                  <button type="submit" className="button button-dark" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : organization ? 'Request a proposal' : ['Continue', 'Review visit', 'Send visit request'][step]}
                  </button>
                </div>
                <p className="booking-alt">Prefer to talk? Call <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.</p>
              </section>
            </form>
          )}
        </div>
      </dialog>
    </BookingContext.Provider>
  )
}

function Field({ field, label, error, children }) {
  return (
    <div className="booking-field">
      <label htmlFor={field.id}>{label}</label>
      {cloneElement(children, { ...field, maxLength: children.props.maxLength ?? field.maxLength })}
      {error && <p className="form-error" id={`${field.id}-error`}>{error}</p>}
    </div>
  )
}
