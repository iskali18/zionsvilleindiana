import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { notFound, permanentRedirect } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import BeehiivForm, { NEWSLETTER_HEADING, NEWSLETTER_DESCRIPTION } from '@/components/BeehiivForm'
import Breadcrumb from '@/components/ui/Breadcrumb'
import ShareButton from '@/components/ui/ShareButton'
import EventEndedBanner, { hasEnded } from '@/components/EventEndedBanner'
import EventInSeasonBanner from '@/components/EventInSeasonBanner'
import FaqSection from '@/components/FaqSection'
import SeasonalGuidesStrip from '@/components/SeasonalGuidesStrip'
import {
  getAllEventSlugs,
  getEvent,
  indianaToday,
  dateParts,
  formatRunDates,
  formatCardDate,
  MONTHS,
  activeRelatedEvent,
  relatedEventAnchor,
  relatedEventDays,
} from '@/lib/content'
import { timeRange, toIso, todayIso, moveToDate } from '@/lib/weekend'
import { hideEndedSections } from '@/lib/ended-sections'
import type { RelatedEvent } from '@/types'
import ChristmasEventTable from '@/components/ChristmasEventTable'
import WinterEventTable from '@/components/WinterEventTable'
import SchoolPerformancesTable from '@/components/SchoolPerformancesTable'
import SantaFireTruckSchedule from '@/components/SantaFireTruckSchedule'
import SantaFireTruckMap from '@/components/SantaFireTruckMap'

interface Props {
  params: Promise<{ slug: string }>
}

/** Event pages are built once, so anything that depends on today's date — the
 *  ended banner, the in-season banner, the seasonal guides strip — would be
 *  frozen at build time without this. An hour matches /events. */
export const revalidate = 3600

export async function generateStaticParams() {
  return getAllEventSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  try {
    const { meta } = await getEvent(slug)
    // While a follow-up event is upcoming or on, search results describe it.
    const related = activeRelatedEvent(meta)
    const metaTitle = related?.metaTitle ?? meta.metaTitle
    const metaDescription = related?.metaDescription ?? meta.metaDescription
    return {
      title: metaTitle,
      description: metaDescription,
      alternates: { canonical: `https://zionsvilleindiana.com/events/${slug}` },
      // A page's openGraph replaces the one in app/layout.tsx entirely, so the
      // site-wide fields (type, siteName, locale) are repeated here.
      openGraph: {
        type: 'website',
        url: `https://zionsvilleindiana.com/events/${slug}`,
        siteName: 'Zionsville Indiana',
        locale: 'en_US',
        title: metaTitle,
        description: metaDescription,
        // JPG copy of the hero photo, made by ./share.jpg/route.ts. Messenger
        // does not show WebP previews, and the size lets Facebook show the
        // image on the first share.
        images: [
          {
            url: `/events/${slug}/share.jpg`,
            width: 1200,
            height: 630,
            type: 'image/jpeg',
            alt: meta.imageAlt,
          },
        ],
      },
    }
  } catch {
    return {}
  }
}

/** Accepts a short schema.org enum name ("EventScheduled", "InStock") or a
 *  full URL. Returns a full https://schema.org/... URL either way. */
function schemaUrl(value: string): string {
  return value.startsWith('http') ? value : `https://schema.org/${value}`
}

/** For an event with an `occurrences` list, returns the first listed date
 *  (YYYY-MM-DD) on or after today, or null once they have all passed. */
function nextOccurrence(occurrences: Array<string | Date>): string | null {
  const toIso = (v: string | Date): string =>
    v instanceof Date
      ? `${v.getFullYear()}-${String(v.getMonth() + 1).padStart(2, '0')}-${String(v.getDate()).padStart(2, '0')}`
      : v

  const midnight = indianaToday()

  return (
    occurrences
      .map(toIso)
      .sort()
      .find((d) => new Date(d + 'T23:59:59') >= midnight) ?? null
  )
}

/** getEvent() returns raw frontmatter, so an event with an `occurrences` list
 *  still carries the first date of the season in startDate/startDateTime. Roll
 *  those forward to the next upcoming date, keeping the time of day, so the
 *  schema never advertises a date that has already passed. Leaves endDate alone
 *  — that marks the end of the season and drives EventEndedBanner. */
function resolveOccurrenceDates(
  meta: Awaited<ReturnType<typeof getEvent>>['meta']
): Awaited<ReturnType<typeof getEvent>>['meta'] {
  if (!meta.occurrences?.length) return meta

  const next = nextOccurrence(meta.occurrences)
  if (!next) return meta

  // "2027-03-11T16:00:00-05:00" -> "2027-06-10T16:00:00-04:00": same time of
  // day, with the new date's daylight saving offset.
  const withDate = (dt?: string) => (dt ? moveToDate(dt, next) : dt)

  return {
    ...meta,
    startDate: next,
    startDateTime: withDate(meta.startDateTime),
    endDateTime: withDate(meta.endDateTime),
  }
}

function buildEventSchema(rawMeta: Awaited<ReturnType<typeof getEvent>>['meta']) {
  const meta = resolveOccurrenceDates(rawMeta)

  // Season hubs (e.g. Christmas in Zionsville) list several separate events
  // rather than being a single event. Emitting one Event for the whole season
  // would be inaccurate and would compete with the individual event pages,
  // so those pages opt out via `schemaType: WebPage` in frontmatter.
  if (meta.schemaType === 'WebPage') {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: meta.title,
      ...(meta.alternateName && { alternateName: meta.alternateName }),
      description: meta.description,
      url: `https://zionsvilleindiana.com/events/${meta.slug}`,
      // dateModified is a CreativeWork property — valid on WebPage, not on Event.
      ...(meta.lastUpdated && { dateModified: meta.lastUpdated }),
      publisher: {
        '@type': 'Organization',
        name: 'Zionsville Indiana',
        url: 'https://zionsvilleindiana.com',
      },
    }
  }

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': meta.eventType === 'recurring' ? 'EventSeries' : 'Event',
    name: meta.title,
    ...(meta.alternateName && { alternateName: meta.alternateName }),
    description: meta.description,
    // Prefer full datetime if frontmatter provides it; else date-only.
    startDate: meta.startDateTime ?? meta.startDate,
    ...((meta.endDateTime || meta.endDate) && {
      endDate: meta.endDateTime ?? meta.endDate,
    }),
    // Google assumes EventScheduled when omitted, but explicit is clearer
    // and lets frontmatter override for cancelled/postponed events.
    eventStatus: schemaUrl(meta.eventStatus ?? 'EventScheduled'),
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    ...(meta.isAccessibleForFree && { isAccessibleForFree: true }),
    location: {
      '@type': 'Place',
      name: meta.location,
      address: {
        '@type': 'PostalAddress',
        streetAddress: meta.address,
        addressLocality: meta.addressLocality ?? 'Zionsville',
        addressRegion: 'IN',
        // No street address (a parade, a neighborhood route): don't assume a ZIP.
        ...((meta.postalCode || meta.address) && { postalCode: meta.postalCode ?? '46077' }),
        addressCountry: 'US',
      },
    },
    image: `https://zionsvilleindiana.com${meta.image}`,
    url: `https://zionsvilleindiana.com/events/${meta.slug}`,
    ...organizerSchema(meta),
  }

  // Ticket offer — optional. Emit only when frontmatter provides an `offer`
  // block. Use a single Offer (not AggregateOffer) — the price and URL should
  // point to a ticket a user can actually purchase at that price.
  if (meta.offer) {
    schema.offers = {
      '@type': 'Offer',
      price: meta.offer.price,
      priceCurrency: meta.offer.priceCurrency,
      url: meta.offer.url,
      // Only emit availability when the frontmatter states it. Defaulting to
      // InStock would tell Google a ticket is purchasable on pages where the
      // field was simply left off.
      ...(meta.offer.availability && {
        availability: schemaUrl(meta.offer.availability),
      }),
    }
  }

  return schema
}

/** One Event per day of a follow-up event, at its own location. The main
 *  event's schema is left as it is, so Google sees two separate events. */
function buildRelatedEventSchema(
  meta: Awaited<ReturnType<typeof getEvent>>['meta'],
  related: RelatedEvent
) {
  return relatedEventDays(related).map((day) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: related.title,
    description: related.description,
    startDate: day.start,
    ...(day.end && { endDate: day.end }),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: related.location,
      address: {
        '@type': 'PostalAddress',
        streetAddress: related.address,
        addressLocality: related.addressLocality ?? 'Zionsville',
        addressRegion: 'IN',
        ...((related.postalCode || related.address) && { postalCode: related.postalCode ?? '46077' }),
        addressCountry: 'US',
      },
    },
    image: `https://zionsvilleindiana.com${related.image ?? meta.image}`,
    url: `https://zionsvilleindiana.com/events/${meta.slug}#${relatedEventAnchor(related)}`,
    ...organizerSchema(meta),
  }))
}

/** The event's real organizer from frontmatter (`organizer`, optional
 *  `organizerUrl`). Left out of the schema when a page doesn't name one,
 *  rather than crediting this website. */
function organizerSchema(meta: Awaited<ReturnType<typeof getEvent>>['meta']) {
  if (!meta.organizer) return {}
  return {
    organizer: {
      '@type': 'Organization',
      name: meta.organizer,
      ...(meta.organizerUrl && { url: meta.organizerUrl }),
    },
  }
}

const WEEKDAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** "Thursday, Oct. 22 – Sunday, Oct. 25, 2026", or one day. */
function formatRelatedDates(related: RelatedEvent): string {
  const a = dateParts(related.startDate)
  const day = (p: typeof a) => `${WEEKDAYS_LONG[p.weekday]}, ${MONTHS[p.m - 1]} ${p.d}`
  if (!related.endDate) return `${day(a)}, ${a.y}`
  const b = dateParts(related.endDate)
  if (a.y === b.y && a.m === b.m && a.d === b.d) return `${day(a)}, ${a.y}`
  return `${day(a)}${a.y === b.y ? '' : `, ${a.y}`} – ${day(b)}, ${b.y}`
}

/** The notice's time line, with noon written out: "Noon–5 PM", "Noon". */
function noticeTime(related: RelatedEvent): string | undefined {
  const range = timeRange(clock12(related.startTime), clock12(related.endTime))
  if (range === '12 PM') return 'Noon'
  return range?.replace(/^12(?=–)/, 'Noon').replace(/–12 PM$/, '–Noon')
}

/** "12:00" -> "12:00 PM", the form timeRange() reads. */
function clock12(time?: string): string | undefined {
  const match = time?.match(/^(\d{1,2}):(\d{2})$/)
  if (!match) return undefined
  const hours = Number(match[1])
  return `${hours % 12 || 12}:${match[2]} ${hours < 12 ? 'AM' : 'PM'}`
}

/** An `occurrences` event whose dates skip days, so a plain range would read
 *  as every day. Two dates are both shown ("Wed, Dec. 16, 2026 & Sun,
 *  Feb. 14, 2027"); more than two read "Select dates · Sat, Dec. 5 – Sun,
 *  Dec. 20, 2026". Past dates drop off. Back-to-back dates return null and
 *  get the usual range. */
function formatOccurrenceDates(occurrences: Array<string | Date>): string | null {
  const today = todayIso()
  const dates = [...new Set(occurrences.map(toIso))].sort().filter((d) => d >= today)
  if (dates.length < 2) return null
  const dayNumber = (d: string) => {
    const { y, m, d: day } = dateParts(d)
    return Date.UTC(y, m - 1, day) / 86400000
  }
  const hasGaps = dates.some((d, i) => i > 0 && dayNumber(d) - dayNumber(dates[i - 1]) !== 1)
  if (!hasGaps) return null
  const first = dates[0]
  const last = dates[dates.length - 1]
  const firstWithYear = dateParts(first).y !== dateParts(last).y
  const separator = dates.length === 2 ? ' & ' : ' – '
  const range = `${formatCardDate(first, firstWithYear)}${separator}${formatCardDate(last)}`
  return dates.length === 2 ? range : `Select dates · ${range}`
}

/** Same month style as the event cards (formatCardDate in lib/content):
 *  "Sat, Oct. 10 – Tue, Oct. 13, 2026" for a range ("Ongoing through Tue,
 *  Oct. 13, 2026" once it has started), "Saturday, Oct. 24, 2026" for a
 *  single day. */
function formatEventDate(meta: Awaited<ReturnType<typeof getEvent>>['meta']): string {
  if (meta.perennial && meta.perennialLabel) return meta.perennialLabel
  if (meta.recurrenceLabel) return meta.recurrenceLabel
  const occurrenceDates = meta.occurrences?.length ? formatOccurrenceDates(meta.occurrences) : null
  if (occurrenceDates) return occurrenceDates
  if (meta.endDate && meta.endDate !== meta.startDate) {
    return formatRunDates(meta.startDate, meta.endDate)
  }
  const { y, m, d, weekday } = dateParts(meta.startDate)
  return `${WEEKDAYS_LONG[weekday]}, ${MONTHS[m - 1]} ${d}, ${y}`
}

/** True when the page's own text already links to this address. Ignores a
 *  trailing slash and the &amp; that HTML puts in place of &. */
function bodyLinksTo(html: string, url: string): boolean {
  const clean = (u: string) => u.replace(/&amp;/g, '&').replace(/\/+$/, '')
  const target = clean(url)
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    if (clean(match[1]) === target) return true
  }
  return false
}

/** Matches ArticleLayout's formatter so the freshness date reads the same on
 *  both page types. Parsed as local time — new Date('2026-09-16') is UTC
 *  midnight, which lands on the previous day west of Greenwich. */
function formatDate(iso: string | Date): string {
  const d = typeof iso === 'string' ? new Date(iso + 'T00:00:00') : iso
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

/** Public restrooms at Main and Sycamore, shown after the map in the downtown
 *  Parking & Restrooms section. Kept here so the hours and photo change in
 *  one place. */
function DowntownRestrooms() {
  return (
    <div className="mt-6">
      <figure className="sm:float-right sm:ml-6 sm:mb-4 sm:w-72 mb-4">
        <a
          href="/images/events/public-restrooms-downtown-zionsville.webp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View full-size image in new tab"
        >
          <Image
            src="/images/events/public-restrooms-downtown-zionsville.webp"
            alt="Public restroom trailer with a wheelchair-accessible entrance ramp in downtown Zionsville, Indiana."
            width={576}
            height={432}
            sizes="(min-width: 640px) 288px, 100vw"
            className="rounded-lg shadow-sm w-full h-auto"
          />
        </a>
        <figcaption className="text-xs text-stone-500 italic mt-2">
          The public restroom trailer in the Main Street and Sycamore Street parking lot.
        </figcaption>
      </figure>
      <p className="text-stone-700 leading-relaxed">
        Public restrooms are located in the public parking lot at the northwest corner of Main
        Street and Sycamore Street, just south of The Friendly Tavern. They are open daily from
        7:00 a.m. to 10:00 p.m., with extended hours during special events. The facilities include
        separate men’s and women’s restrooms and a wheelchair-accessible restroom with a baby
        changing table. Additional portable restrooms are typically available during major events.
      </p>
      <div className="clear-both" />
    </div>
  )
}

/** Turns [text](url) in a map description into a link. Links to other sites
 *  open in a new tab; everything else stays plain text. */
function renderMapDescription(text: string): ReactNode[] {
  const parts: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    const i = m.index ?? 0
    if (i > last) parts.push(text.slice(last, i))
    const external = m[2].startsWith('http')
    parts.push(
      <a
        key={i}
        href={m[2]}
        className="text-brick-600 hover:underline"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {m[1]}
      </a>
    )
    last = i + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

const getLinkText = (url: string) => {
  const clean = url
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
  return `${clean} →`
}

/** Where a page wants the newsletter sign-up, set in its markdown. */
const NEWSLETTER_MARKER = '<!-- NEWSLETTER -->'

/** beehiiv Slim form in the boxed callout, same as /events. */
function NewsletterBox() {
  return (
    <BeehiivForm
      form="slim"
      heading={NEWSLETTER_HEADING}
      description={NEWSLETTER_DESCRIPTION}
      className="my-10"
    />
  )
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params
  let data: Awaited<ReturnType<typeof getEvent>>

  try {
    data = await getEvent(slug)
  } catch {
    notFound()
  }

  // Roll an occurrences-list event forward to its next date before anything
  // renders. Without this the page sees the season's first date, so the
  // in-season banner shows on every day of the range, not just event days.
  const { meta: rawMeta } = data
  // Sections with an "ends" tag drop off once their date has passed.
  const contentHtml = hideEndedSections(data.contentHtml)

  // Card-only events have no page of their own. Send anyone who lands on
  // /events/{slug} to the hub section instead. Outside the try/catch above,
  // because permanentRedirect works by throwing.
  if (rawMeta.linkTo) permanentRedirect(rawMeta.linkTo)
  const meta = resolveOccurrenceDates(rawMeta)

  // A follow-up event that is upcoming or on takes the place of the "ended"
  // banner, so the page leads with what people can still go to.
  const related = activeRelatedEvent(meta)
  const showEnded = !related && hasEnded(meta.startDate, meta.endDate)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildEventSchema(meta)) }}
      />
      {related && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildRelatedEventSchema(meta, related)),
          }}
        />
      )}
      {meta.faqs && meta.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: meta.faqs.map(({ q, a }) => ({
                '@type': 'Question',
                name: q,
                acceptedAnswer: { '@type': 'Answer', text: a },
              })),
            }),
          }}
        />
      )}
      <Header />
      <main>
        {/* ── Hero with overlaid H1 ─────────────────────────────────── */}
        <div className="relative h-72 sm:h-96 bg-stone-900 overflow-hidden">
          <Image
            src={meta.image}
            alt={meta.imageAlt}
            fill
            className="object-cover opacity-90"
            style={{ objectPosition: meta.hero_position ?? 'center 55%' }}
            priority
          />
          {/* Dark gradient for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {/* Breadcrumb top-left */}
          <div className="absolute top-4 left-4 sm:left-6">
            <Breadcrumb
              items={[
                { label: 'Events', href: '/events' },
                { label: meta.title, href: `/events/${slug}` },
              ]}
              light
            />
          </div>

          {/* H1 + date + location bottom-left, photo credit bottom-right */}
          <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 pb-6">
            <p className="text-brick-300 font-medium text-sm mb-1">
              {formatEventDate(meta)}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl text-white font-bold leading-tight mb-1">
              {meta.title}
            </h1>
            {/* Location, a thin divider, then Share. The divider and Share stay
                together, so a long location wraps without stranding the divider.
                Share uses the canonical URL. */}
            <p className="text-stone-300 text-sm">
              {meta.location}
              <span className="inline-flex items-center gap-3 ml-3 align-bottom whitespace-nowrap print:hidden">
                <span aria-hidden="true" className="h-4 w-px bg-white/40" />
                <ShareButton
                  url={`https://zionsvilleindiana.com/events/${slug}`}
                  title={meta.title}
                  tone="light"
                />
              </span>
            </p>
            {meta.photoCredit && (
              <p
                className="absolute bottom-2 right-3 text-white/60 text-xs"
                style={{ textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}
              >
                {meta.photoCredit}
              </p>
            )}
          </div>

          {/* Photo credit bottom-right */}
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          {/* Follow-up event notice, shown through its last day. While it
              shows, the "ended" banner stays off. */}
          {related ? (
            <section
              id={relatedEventAnchor(related)}
              className="my-6 p-5 bg-white border-l-4 border-village-600 rounded-r-lg scroll-mt-24"
            >
              <h2 className="font-display text-2xl text-stone-900 font-bold mb-2">
                {related.heading ?? related.title}
              </h2>
              <p className="text-sm text-stone-900 font-semibold mb-3">
                {[
                  formatRelatedDates(related),
                  noticeTime(related),
                  related.location,
                  related.address,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
              <p className="text-stone-700 leading-relaxed">{related.description}</p>
              {related.url && (
                <p className="mt-3 mb-0">
                  <a
                    href={related.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-brick-600 hover:text-brick-700"
                  >
                    {related.linkText ? `${related.linkText} →` : getLinkText(related.url)}
                  </a>
                </p>
              )}
            </section>
          ) : (
            /* Event ended banner (renders only if end date has passed) */
            <EventEndedBanner startDate={meta.startDate} endDate={meta.endDate} />
          )}

          {/* Event in-season banner (renders only when today falls within
              startDate–endDate AND an inSeasonMessage is set in frontmatter) */}
          <EventInSeasonBanner
            startDate={meta.startDate}
            endDate={meta.endDate}
            message={meta.inSeasonMessage}
          />

          {/* Details — mono info strip */}
          <dl className="font-mono text-sm leading-7 mb-10 bg-stone-50 border border-stone-200 rounded-lg px-5 py-4 space-y-1">
            <div>
              <span className="inline-block w-28 sm:w-32 text-stone-500 font-medium">When</span>
              <span className="text-stone-900 font-semibold">{formatEventDate(meta)}</span>
            </div>
            <div>
              <span className="inline-block w-28 sm:w-32 text-stone-500 font-medium">Where</span>
              <span className="text-stone-900 font-semibold">{meta.location}</span>
            </div>
          </dl>

          {/* Freshness date, in the same position and style as ArticleLayout. */}
          {meta.lastUpdated && (
            <p className="text-xs text-stone-500 mb-6 print:hidden">
              Updated {formatDate(meta.lastUpdated)}
            </p>
          )}

          {/* Body content. A page that embeds an interactive component puts a
              marker in its markdown; the body splits at each marker and the
              component renders in its place. A page can use more than one.
              - CHRISTMAS_EVENT_TABLE: the Christmas in Zionsville table
                (that page only).
              - WINTER_EVENT_TABLE: the Winter in Zionsville table (that page
                only).
              - SCHOOL_PERFORMANCES_TABLE: the Zionsville school concerts and
                performances schedule (that page only).
              - SEASONAL_STRIP: the seasonal guides strip, usually just after
                Quick Facts. Once the event has ended the links move up into
                EventEndedBanner instead, so the page never shows two
                seasonal callouts.
              - SANTA_FIRE_TRUCK_SCHEDULE: the fire truck ride search and
                schedule.
              - SANTA_FIRE_TRUCK_MAP: the fire truck ride neighborhood map.
              - NEWSLETTER: the newsletter sign-up. Goes after the main content,
                before the page's own Parking, Restrooms or Downtown Map
                section. Pages without it get the form after the body. */}
          {(() => {
            const TABLE = '<!-- CHRISTMAS_EVENT_TABLE -->'
            const WINTER_TABLE = '<!-- WINTER_EVENT_TABLE -->'
            const SCHOOL_TABLE = '<!-- SCHOOL_PERFORMANCES_TABLE -->'
            const STRIP = '<!-- SEASONAL_STRIP -->'
            const SANTA = '<!-- SANTA_FIRE_TRUCK_SCHEDULE -->'
            const SANTA_MAP = '<!-- SANTA_FIRE_TRUCK_MAP -->'
            const parts = contentHtml.split(
              /(<!-- (?:CHRISTMAS_EVENT_TABLE|WINTER_EVENT_TABLE|SCHOOL_PERFORMANCES_TABLE|SEASONAL_STRIP|SANTA_FIRE_TRUCK_SCHEDULE|SANTA_FIRE_TRUCK_MAP|NEWSLETTER) -->)/
            )
            return parts.map((part, i) => {
              if (part === TABLE) {
                return slug === 'christmas-in-zionsville' ? <ChristmasEventTable key={i} /> : null
              }
              if (part === WINTER_TABLE) {
                return slug === 'winter-in-zionsville' ? <WinterEventTable key={i} /> : null
              }
              if (part === SCHOOL_TABLE) {
                return slug === 'zionsville-school-performances' ? (
                  <SchoolPerformancesTable key={i} />
                ) : null
              }
              if (part === STRIP) {
                return showEnded ? null : <SeasonalGuidesStrip key={i} kind="event" tone="plain" />
              }
              if (part === SANTA) return <SantaFireTruckSchedule key={i} />
              if (part === SANTA_MAP) return <SantaFireTruckMap key={i} />
              if (part === NEWSLETTER_MARKER) return <NewsletterBox key={i} />
              return part.trim() ? (
                <div key={i} className="prose-village" dangerouslySetInnerHTML={{ __html: part }} />
              ) : null
            })
          })()}

          {/* Newsletter sign-up for pages without the NEWSLETTER marker: after
              the page's own content, before the template's Parking & Restrooms
              section and the FAQs. */}
          {!contentHtml.includes(NEWSLETTER_MARKER) && <NewsletterBox />}

          {/* Map (optional, set via mapEmbedUrl in frontmatter) */}
          {meta.mapEmbedUrl && (
            <section className="mt-10">
              {/* Heading and line come from the event's own file. Pages that set
                  neither get the downtown section: the parking line, the map,
                  then the downtown restrooms. */}
              <h2 className="font-display text-2xl text-stone-800 font-bold mb-2">
                {meta.mapHeading ?? 'Parking & Restrooms'}
              </h2>
              {(() => {
                const line =
                  meta.mapDescription ??
                  (meta.mapHeading
                    ? null
                    : 'Use the map below to find public lots, street parking areas, and nearby restaurants. Blue P icons mark public parking lots, while green P icons mark street parking areas. Tap any pin for details or directions in Google Maps.')
                return line ? (
                  <p className="text-sm text-stone-600 mb-4">{renderMapDescription(line)}</p>
                ) : (
                  <div className="mb-4" />
                )
              })()}
              <div className="aspect-video w-full overflow-hidden rounded-lg border border-stone-200 shadow-sm">
                <iframe
                  src={meta.mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  title={meta.mapTitle ?? `${meta.title} map`}
                />
              </div>
              {!meta.mapHeading && <DowntownRestrooms />}
            </section>
          )}

          {/* FAQs — the visible counterpart to the FAQPage JSON-LD above.
              Renders nothing when frontmatter has no `faqs`. */}
          <FaqSection faqs={meta.faqs} />

          {/* External link, moved here from the info box at the top. Skipped
              when the page's own text already links to the same address. */}
          {meta.externalUrl &&
            !meta.perennial &&
            !bodyLinksTo(contentHtml, meta.externalUrl) && (
            <p className="mt-10 text-stone-700">
              <strong className="text-stone-900">More info:</strong>{' '}
              <a
                href={meta.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brick-600 hover:text-brick-700"
              >
                {getLinkText(meta.externalUrl)}
              </a>
            </p>
          )}

          {/* ── CTA ──────────────────────────────────────────────────── */}
          <div className="mt-10 pt-6 border-t border-stone-200 flex flex-wrap gap-6">
            <Link href="/events" className="text-sm text-brick-600 hover:text-brick-700 font-medium">
              All events →
            </Link>
            <Link href="/downtown" className="text-sm text-brick-600 hover:text-brick-700 font-medium">
              Explore downtown Zionsville →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
