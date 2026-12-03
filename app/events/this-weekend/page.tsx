import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Breadcrumb from '@/components/ui/Breadcrumb'
import SeasonalGuidesStrip from '@/components/SeasonalGuidesStrip'
import { dateParts } from '@/lib/content'
import {
  getWeekendData,
  formatDateRange,
  formatDayHeading,
  joinNames,
  fitNames,
} from '@/lib/weekend'
import { ItemList, ComingUpList, ListingsSchema } from '@/components/EventListings'

const PAGE_URL = 'https://zionsvilleindiana.com/events/this-weekend'

/** The weekend changes every Monday and calendar entries change any time, so
 *  this page rebuilds hourly, like the calendar data it reads. */
export const revalidate = 3600

/** Longest description that shows in full in Google results. */
const DESCRIPTION_LIMIT = 160

export async function generateMetadata(): Promise<Metadata> {
  const { friday, sunday, all } = await getWeekendData()
  const range = formatDateRange(friday, sunday)
  const year = dateParts(sunday).y
  const title = `Zionsville Events This Weekend (${range})`

  // Name as many events as fit, then "and more" if any were left off.
  const lead = `Things to do in Zionsville the weekend of ${range}, ${year}: `
  const names = [...new Set(all.map((i) => i.title))]
  const description =
    fitNames(names, DESCRIPTION_LIMIT, (shown, more) =>
      more ? `${lead}${shown.join(', ')}${shown.length > 1 ? ',' : ''} and more.` : `${lead}${joinNames(shown)}.`
    ) ?? `Things to do in Zionsville the weekend of ${range}, ${year}, plus what\u2019s coming up next.`

  // Share image: the first listing with a photo, so the preview changes weekly.
  const first = all.find((i) => i.image)
  const image = first?.image ? { url: first.image, alt: first.imageAlt ?? '' } : null

  return {
    title,
    description,
    alternates: { canonical: PAGE_URL },
    // A page's openGraph replaces the one in app/layout.tsx entirely, so the
    // site-wide fields are repeated here. With no event photo this weekend,
    // the site's default share image is used.
    openGraph: {
      type: 'website',
      url: PAGE_URL,
      siteName: 'Zionsville Indiana',
      locale: 'en_US',
      title,
      description,
      images: [image ? { url: image.url, alt: image.alt } : { url: '/images/og-default.jpg', width: 1200, height: 630 }],
    },
  }
}

export default async function ThisWeekendPage() {
  const { friday, sunday, days, comingUp, all } = await getWeekendData()
  const range = formatDateRange(friday, sunday)
  const year = dateParts(sunday).y
  const isEmpty = all.length === 0

  return (
    <>
      <ListingsSchema name={`Zionsville Events This Weekend (${range}, ${year})`} items={all} />
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <Breadcrumb
          items={[
            { label: 'Events', href: '/events' },
            { label: 'This Weekend', href: '/events/this-weekend' },
          ]}
        />

        <div className="mt-6 mb-4">
          <h1 className="font-display text-4xl text-stone-900">Zionsville Events This Weekend</h1>
        </div>

        <div className="max-w-3xl mb-10">
          <p className="text-stone-600 leading-relaxed">
            Find things to do in Zionsville this weekend, {range}, {year}, with featured events and
            local activities. This list updates every hour. For later dates, see{' '}
            <Link href="/events" className="text-brick-600 hover:text-brick-700">
              all Zionsville events
            </Link>
            .
          </p>
        </div>

        {isEmpty && (
          <p className="mb-14 rounded-lg border border-stone-200 bg-white px-5 py-6 text-stone-600">
            No events are listed for the weekend of {range} yet. See what&rsquo;s coming up next below.
          </p>
        )}

        {days.map((day) => (
          <section key={day.date} className="mb-10">
            <h2 className="font-display text-2xl text-stone-800 mb-4">{formatDayHeading(day.date)}</h2>
            <ItemList items={day.items} />
          </section>
        ))}

        <SeasonalGuidesStrip />

        <ComingUpList events={comingUp} />

        <div className="mt-12 pt-8 border-t border-stone-200 flex flex-wrap gap-6">
          <Link href="/events/today" className="text-sm text-brick-600 hover:text-brick-700 font-medium">
            Things to do in Zionsville today →
          </Link>
          <Link href="/events" className="text-sm text-brick-600 hover:text-brick-700 font-medium">
            All Zionsville events →
          </Link>
          <Link href="/downtown" className="text-sm text-brick-600 hover:text-brick-700 font-medium">
            Explore downtown Zionsville →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
