import Link from 'next/link'
import Image from 'next/image'
import { eventHref, formatOccurrenceList, formatRunDates } from '@/lib/content'
import type { WeekendItem } from '@/lib/weekend'
import type { EventMeta } from '@/types'
import BeehiivForm, { NEWSLETTER_HEADING, NEWSLETTER_DESCRIPTION } from '@/components/BeehiivForm'

/** Listing rows shared by the This Weekend and Today pages. */

function ItemRow({ item }: { item: WeekendItem }) {
  // Same link color as the title links in the site's other event tables.
  const titleClass = 'font-medium text-brick-600 hover:text-brick-700 transition-colors'
  return (
    <li className="flex gap-3 sm:gap-4 p-4">
      {item.image && (
        <div className="relative shrink-0 w-24 sm:w-32 aspect-[16/9] rounded overflow-hidden bg-stone-100">
          <Image
            src={item.image}
            alt={item.imageAlt ?? ''}
            fill
            sizes="(min-width: 640px) 128px, 96px"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        {(item.soldOut || item.featured) && (
          <p className="text-xs font-semibold uppercase tracking-wide text-brick-600 mb-0.5">
            {item.soldOut ? 'Sold Out' : 'Featured'}
          </p>
        )}
        {item.href && item.external ? (
          <a href={item.href} target="_blank" rel="noopener noreferrer" className={titleClass}>
            {item.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : item.href ? (
          <Link href={item.href} className={titleClass}>
            {item.title}
          </Link>
        ) : (
          <span className="font-medium text-stone-900">{item.title}</span>
        )}
        {(item.time || item.location) && (
          <p className="text-xs text-stone-500 mt-0.5">
            {[item.time, item.location].filter(Boolean).join(' · ')}
          </p>
        )}
        {item.description && (
          <p className="text-sm text-stone-500 mt-1 line-clamp-2">{item.description}</p>
        )}
      </div>
    </li>
  )
}

export function ItemList({ items }: { items: WeekendItem[] }) {
  return (
    <ul className="divide-y divide-stone-100 border border-stone-200 rounded-lg bg-white overflow-hidden">
      {items.map((item) => (
        <ItemRow key={item.key} item={item} />
      ))}
    </ul>
  )
}

/** Newsletter sign-up under Coming Up Next on This Weekend and Today. */
function NewsletterBox() {
  return (
    <BeehiivForm
      form="slim"
      heading={NEWSLETTER_HEADING}
      description={NEWSLETTER_DESCRIPTION}
      className="mt-4 mb-10"
    />
  )
}

/** The "Coming Up Next" section: featured events after the listed dates,
 *  followed by the newsletter sign-up. */
export function ComingUpList({ events }: { events: EventMeta[] }) {
  if (events.length === 0) return <NewsletterBox />
  return (
    <>
    <section className="mt-4 mb-10">
      <h2 className="font-display text-2xl text-stone-800 mb-4">Coming Up Next</h2>
      <ul className="divide-y divide-stone-100 border border-stone-200 rounded-lg bg-white overflow-hidden">
        {events.map((event) => (
          <li key={event.slug} className="flex gap-3 sm:gap-4 p-4">
            {event.image && (
              <div className="relative shrink-0 w-24 sm:w-32 aspect-[16/9] rounded overflow-hidden bg-stone-100">
                <Image
                  src={event.image}
                  alt={event.imageAlt ?? ''}
                  fill
                  sizes="(min-width: 640px) 128px, 96px"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              {event.soldOut && (
                <p className="text-xs font-semibold uppercase tracking-wide text-brick-600 mb-0.5">Sold Out</p>
              )}
              <p className="text-xs text-stone-500 font-medium mb-0.5">
                {(event.occurrences?.length ? formatOccurrenceList(event.occurrences) : null) ??
                  event.recurrenceLabel ??
                  formatRunDates(event.startDate, event.endDate)}
              </p>
              <Link
                href={eventHref(event)}
                className="font-medium text-brick-600 hover:text-brick-700 transition-colors"
              >
                {event.title}
              </Link>
              {event.location && <p className="text-xs text-stone-500 mt-0.5">{event.location}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
    <NewsletterBox />
    </>
  )
}

/** Schema for a listings page: one ItemList, plus one Event per listing that
 *  has enough details for it. Card-only events have no page of their own, so
 *  these pages are the only place they get Event schema. */
export function ListingsSchema({ name, items }: { name: string; items: WeekendItem[] }) {
  const list = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items
      .filter((i) => i.href)
      .map((i, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: i.title,
        url: i.href!.startsWith('http') ? i.href : `https://zionsvilleindiana.com${i.href}`,
      })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }} />
      {items
        .filter((i) => i.schema)
        .map((i) => (
          <script
            key={`schema-${i.key}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(i.schema) }}
          />
        ))}
    </>
  )
}
