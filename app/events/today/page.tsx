import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Breadcrumb from '@/components/ui/Breadcrumb'
import SeasonalGuidesStrip from '@/components/SeasonalGuidesStrip'
import { dateParts } from '@/lib/content'
import { getTodayData, formatDayHeading } from '@/lib/weekend'
import { ItemList, ComingUpList, ListingsSchema } from '@/components/EventListings'

const PAGE_URL = 'https://zionsvilleindiana.com/events/today'

/** Built on every visit, not rebuilt hourly. With an hourly rebuild, the
 *  first visitor after midnight would get the previous day's list. The
 *  calendar data is still cached for an hour in lib/calendar, so this adds
 *  no extra calendar requests. */
export const dynamic = 'force-dynamic'

const TITLE = 'Things to Do in Zionsville Today | Events & Activities'
// No date in the title or description: Google keeps them for days, so a
// date there would look out of date in search results.
const DESCRIPTION =
  'Things to do in Zionsville, Indiana today: featured events, local activities, and what’s coming up next. The list updates throughout the day.'

export async function generateMetadata(): Promise<Metadata> {
  const { all } = await getTodayData()
  // Share image: the first listing with a photo, so the preview changes daily.
  const first = all.find((i) => i.image)
  const image = first?.image ? { url: first.image, alt: first.imageAlt ?? '' } : null

  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    // A page's openGraph replaces the one in app/layout.tsx entirely, so the
    // site-wide fields are repeated here.
    openGraph: {
      type: 'website',
      url: PAGE_URL,
      siteName: 'Zionsville Indiana',
      locale: 'en_US',
      title: TITLE,
      description: DESCRIPTION,
      images: [image ? { url: image.url, alt: image.alt } : { url: '/images/og-default.jpg', width: 1200, height: 630 }],
    },
  }
}

export default async function TodayPage() {
  const { today, days, comingUp, all } = await getTodayData()
  const dateLabel = `${formatDayHeading(today)}, ${dateParts(today).y}`
  const items = days[0]?.items ?? []

  return (
    <>
      <ListingsSchema name={`Things to Do in Zionsville Today (${dateLabel})`} items={all} />
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <Breadcrumb
          items={[
            { label: 'Events', href: '/events' },
            { label: 'Today', href: '/events/today' },
          ]}
        />

        <div className="mt-6 mb-4">
          <h1 className="font-display text-4xl text-stone-900">Things to Do in Zionsville Today</h1>
        </div>

        <div className="max-w-3xl mb-10">
          <p className="text-stone-600 leading-relaxed">
            Find things to do in Zionsville today, {dateLabel}, with featured events and local
            activities. This list updates throughout the day. For the days ahead, see{' '}
            <Link href="/events/this-weekend" className="text-brick-600 hover:text-brick-700">
              Zionsville events this weekend
            </Link>{' '}
            or{' '}
            <Link href="/events" className="text-brick-600 hover:text-brick-700">
              all Zionsville events
            </Link>
            .
          </p>
        </div>

        {items.length > 0 ? (
          <section className="mb-10">
            <ItemList items={items} />
          </section>
        ) : (
          <p className="mb-14 rounded-lg border border-stone-200 bg-white px-5 py-6 text-stone-600">
            No events are listed for today. See what&rsquo;s coming up next below.
          </p>
        )}

        <SeasonalGuidesStrip />

        <ComingUpList events={comingUp} />

        <div className="mt-12 pt-8 border-t border-stone-200 flex flex-wrap gap-6">
          <Link href="/events/this-weekend" className="text-sm text-brick-600 hover:text-brick-700 font-medium">
            Zionsville events this weekend →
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
