import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Breadcrumb from '@/components/ui/Breadcrumb'
import RestaurantDirectory from '@/components/RestaurantDirectory'
import { LOCATIONS, nameUrl, type RestaurantLocation } from '@/lib/restaurants'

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

/** Schema.org type for a location, from its dining style and tags. */
function schemaType(l: RestaurantLocation): string {
  if (l.diningType === 'Café' && l.tags.includes('Coffee')) return 'CafeOrCoffeeShop'
  if (l.diningType === 'Dessert shop' && l.tags.includes('Ice Cream')) return 'IceCreamShop'
  if (l.diningType === 'Bakery / dessert shop') return 'Bakery'
  if (l.diningType === 'Grab & go') return l.tags.includes('Bakery') ? 'Bakery' : 'FoodEstablishment'
  return 'Restaurant'
}

/** Every location in the directory, built from lib/restaurants.json. */
const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Restaurants & Dining in Zionsville',
  url: PAGE_URL,
  itemListOrder: 'https://schema.org/ItemListUnordered',
  numberOfItems: LOCATIONS.length,
  itemListElement: LOCATIONS.map((l, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': schemaType(l),
      name: l.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: l.address,
        addressLocality: l.city,
        addressRegion: l.state,
        postalCode: l.zip,
        addressCountry: 'US',
      },
      servesCuisine: l.cuisine,
      // Left out of the JSON when there is no link.
      url: nameUrl(l) ?? undefined,
    },
  })),
}

/** Credit for the hero photo. Leave it empty to show no credit. */
const HERO_CREDIT: string = ''

export default function RestaurantsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <Header />
      <main>
        {/* Same hero as the articles (components/ArticleLayout.tsx). */}
        <div className="relative h-72 sm:h-96 bg-stone-900 overflow-hidden">
          <Image
            src="/images/articles/restaurants-zionsville-pizza.webp"
            alt="Close-up overhead view of a blistered-crust pizza topped with tomato sauce, melted cheese, shredded cheese, halved cherry tomatoes, and fresh basil leaves on a dark pan, with a second pizza partially visible out of focus in the background."
            fill
            className="object-cover opacity-90"
            style={{ objectPosition: 'center 25%' }}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          <div className="absolute top-4 left-4 sm:left-6">
            <Breadcrumb items={[{ label: 'Restaurants', href: '/restaurants' }]} light />
          </div>

          <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 pb-6">
            <h1 className="font-display text-3xl sm:text-4xl text-white font-bold leading-tight">
              Restaurants &amp; Dining in Zionsville
            </h1>
            {/* Desktop: credit sits on the photo, bottom right. */}
            {HERO_CREDIT && (
              <p
                className="hidden sm:block absolute bottom-2 right-3 text-white/60 text-xs"
                style={{ textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}
              >
                {HERO_CREDIT}
              </p>
            )}
          </div>
        </div>
        {/* Mobile: credit goes below the photo so it can't run into the H1. */}
        {HERO_CREDIT && (
          <p className="sm:hidden px-4 pt-1.5 text-right text-xs text-stone-500">{HERO_CREDIT}</p>
        )}

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <div className="space-y-3 text-stone-600 leading-relaxed">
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
        </div>
      </main>
      <Footer />
    </>
  )
}
