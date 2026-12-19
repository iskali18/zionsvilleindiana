'use client'

import { useEffect, useRef } from 'react'
import Script from 'next/script'
import Link from 'next/link'

/** beehiiv newsletter sign-up forms. Both sign people up to the same list.
 *  - slim: one row, email field and Subscribe button (events pages)
 *  - full: title, subtitle, email field and privacy checkbox (/newsletter)
 *  Colors, fonts and wording are set in the beehiiv dashboard. */
export const BEEHIIV_FORMS = {
  slim: 'be2838d7-a5f6-4e42-9ce1-1633892bbd03',
  full: '70b37ac5-01cf-4809-9e03-94cdef4876e4',
} as const

/** Wording above the Slim box on the events pages. */
export const NEWSLETTER_HEADING = 'Want Zionsville events in your inbox?'
export const NEWSLETTER_DESCRIPTION =
  'The newsletter is coming soon. Sign up to receive upcoming events, new local guides, and seasonal updates, sent once a week or less.'

interface Props {
  form?: keyof typeof BEEHIIV_FORMS
  /** Optional label and line above the form, shown as a boxed callout in the
   *  site's own fonts. */
  heading?: string
  description?: string
  className?: string
}

/** beehiiv's loader draws the form where its script tag sits, so the tag is
 *  added inside this box after the page loads. */
export default function BeehiivForm({ form = 'slim', heading, description, className = '' }: Props) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://subscribe-forms.beehiiv.com/v3/loader.js'
    script.setAttribute('data-beehiiv-form', BEEHIIV_FORMS[form])
    el.appendChild(script)
    return () => {
      el.innerHTML = ''
    }
  }, [form])

  return (
    <div
      className={
        heading || description
          ? `bg-village-50 border border-village-200 border-l-4 border-l-village-600 rounded-r-lg px-5 py-5 sm:px-6 max-w-3xl ${className}`
          : className
      }
    >
      {/* Styled as a callout, like the site's other boxed notes, so it doesn't
          read as a section heading for the page around it. */}
      {heading && (
        <p className="font-display text-xl text-village-800 mb-1">{heading}</p>
      )}
      {description && <p className="text-sm text-stone-700 leading-relaxed mb-4">{description}</p>}
      <div ref={box} />
      {form === 'slim' && (
        <p className="text-xs text-stone-500 mt-3">
          Email addresses are used only to send the newsletter. Unsubscribe anytime.{' '}
          <Link href="/privacy" className="text-brick-600 hover:text-brick-700">
            Privacy Policy
          </Link>
        </p>
      )}
      {/* beehiiv's attribution tracking (which page a sign-up came from). */}
      <Script
        id="beehiiv-attribution"
        src="https://subscribe-forms.beehiiv.com/attribution.js"
        strategy="afterInteractive"
      />
    </div>
  )
}
