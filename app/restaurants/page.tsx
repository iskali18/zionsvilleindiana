import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Breadcrumb from '@/components/ui/Breadcrumb'
import RestaurantDirectory from '@/components/RestaurantDirectory'

const PAGE_URL = 'https://zionsvilleindiana.com/restaurants'
const TITLE = 'Zionsville, IN Restaurants, Cafés & Dining Guide'
const DESCRIPTION =
  'Find restaurants, cafés, bakeries, ice cream shops and grab & go options. Filter by cuisine, dining style and location.'

export const metadata: Metadata = {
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
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630 }],
  },
}

/** Links at the bottom of the page. */
const ctas = [
  { label: 'Downtown Zionsville restaurants', href: '/articles/downtown-zionsville-restaurants' },
  { label: 'Breakfast and brunch in Zionsville', href: '/articles/breakfast-brunch' },
  { label: 'Zionsville coffee shops', href: '/articles/coffee-shops' },
]

export default function RestaurantsPage() {
  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <Breadcrumb items={[{ label: 'Restaurants', href: '/restaurants' }]} />

        <h1 className="mt-6 font-display text-4xl text-stone-900">Restaurants &amp; Dining in Zionsville</h1>
        <div className="mt-4 space-y-3 text-stone-600 leading-relaxed">
          <p>
            Zionsville’s dining options range from French bistros and Italian restaurants along downtown’s brick
            Main Street to neighborhood pubs, steakhouses and fast-casual restaurants along Michigan Road and
            Whitestown Parkway.
          </p>
          <p>
            Explore restaurants, cafés, bakeries, ice cream shops and markets with ready-to-eat meals. Filter by
            cuisine, dining style, or location.
          </p>
        </div>

        <RestaurantDirectory />

        <div className="mt-10 pt-6 border-t border-stone-200 flex flex-wrap gap-6">
          {ctas.map((cta) => (
            <Link key={cta.href} href={cta.href} className="text-sm text-brick-600 hover:text-brick-700 font-medium">
              {cta.label} →
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
