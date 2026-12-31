// ─── Event ───────────────────────────────────────────────────────────────────

export type EventType = 'recurring' | 'annual' | 'oneoff'

export interface EventMeta {
  slug: string
  title: string
  description: string
  eventType: EventType
  /** ISO date string for one-off or next occurrence of recurring/annual */
  startDate: string
  endDate?: string
  /** e.g. "Every Saturday, May 16 – September 27" */
  recurrenceLabel?: string
  /** Optional banner text shown at the top of the event page when today's date
   *  falls between startDate and endDate. Rendered by EventInSeasonBanner. */
  inSeasonMessage?: string
  location: string
  address: string
  image: string
  imageAlt: string
  /** Vertical position for the hero image (CSS object-position value, e.g. "center 30%", "center 75%").
   *  Defaults to "center 55%" when omitted. */
  hero_position?: string
  tags: string[]
  externalUrl?: string
  photoCredit?: string
  photoCreditHeroOnly?: boolean
  faqs?: Array<{ q: string; a: string }>
  featured?: boolean
  /** Pins this event to the top until it ends: the first card on the homepage
   *  and /events (with a "Featured" badge), and first on each day it runs on
   *  /events/this-weekend (with a "Featured" label). More than one can be
   *  pinned; pinned events go first in date order. */
  pinned?: boolean
  /** Holds the event's card at a set spot on the events page and homepage,
   *  counting from 1: 4 is the first card of the second row on a computer.
   *  Takes the place of date order and `pinned`. */
  cardPosition?: number
  /** Shows a "Sold Out" badge on the event's card (homepage and /events) and a
   *  "Sold Out" label on /events/this-weekend, in place of "Featured". */
  soldOut?: boolean
  /** Custom badge text on the event's card on /events, e.g. "School Events".
   *  Takes the place of "Featured"; "Sold Out" still comes first. */
  cardBadge?: string
  /** Hours shown on /events/this-weekend when they differ by day. Keys are
   *  weekdays ("friday") or specific dates ("2026-11-28"); a date overrides its
   *  weekday. Values are written as the page shows them, e.g. "10 AM–4 PM" or
   *  "6:30–8 PM". When set, a day with no entry is left off the weekend page,
   *  so a weekday the event is closed simply isn't listed. */
  hoursByDay?: Record<string, string>
  perennial?: boolean
  perennialFor?: string
  perennialSortDate?: string
  perennialSeason?: string
  perennialLabel?: string
  /** Optional Google MyMaps embed URL (e.g., parking and nearby restaurants for an event) */
  mapEmbedUrl?: string
  /** Optional title for the embedded map (used for iframe accessibility) */
  mapTitle?: string
  /** Optional heading shown above the map. When omitted, the page shows the
   *  original downtown heading, "Parking & nearby restaurants". */
  mapHeading?: string
  /** Optional line shown under the map heading. When omitted, pages without a
   *  mapHeading show the original downtown line about the P icons; pages with
   *  their own mapHeading show no line. */
  mapDescription?: string
  /** Explicit list of dates this event happens (YYYY-MM-DD). Use for patterns
   *  the weekly `recurrence` field can't express — monthly, a few scattered
   *  dates, or a run across several weekdays. When set, getAllEvents() resolves
   *  startDate to the next date on or after today, and drops the event once
   *  every listed date has passed. Takes precedence over `recurrence`. */
  occurrences?: string[]
  /** Optional weekly recurrence definition. When set, getAllEvents() resolves
   *  startDate to the next upcoming occurrence within the season window. */
  recurrence?: {
    pattern: 'weekly'
    dayOfWeek: 'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'
    startSeason: string  // YYYY-MM-DD
    endSeason: string    // YYYY-MM-DD
  }
  metaTitle: string
  metaDescription: string
  /** Full ISO datetime with timezone (e.g. "2026-08-28T17:00:00-04:00").
   *  When set, used in Event schema in place of startDate. */
  startDateTime?: string
  /** Full ISO datetime with timezone. When set, used in Event schema in place of endDate. */
  endDateTime?: string
  /** ISO date (YYYY-MM-DD) — last time this page's details were verified.
   *  Emitted as dateModified when schemaType is "WebPage". */
  lastUpdated?: string
  /** City for the venue in Event schema. Defaults to "Zionsville".
   *  Set this for events held outside town (e.g. "Lebanon"). */
  addressLocality?: string
  /** ZIP for the venue in Event schema. Defaults to "46077".
   *  Set this alongside addressLocality for out-of-town venues. */
  postalCode?: string
  /** Overrides the JSON-LD @type for this page. Use "WebPage" for season hubs
   *  that list several separate events rather than being one event themselves,
   *  so they don't compete with the individual event pages for the same
   *  rich result. Defaults to Event / EventSeries based on eventType. */
  schemaType?: 'WebPage'
  /** Short schema.org enum name (e.g. "EventScheduled", "EventCancelled", "EventPostponed").
   *  Defaults to "EventScheduled" in schema when omitted. */
  eventStatus?: string
  /** Optional ticket offer. Emit only when tickets have a purchasable price + URL. */
  offer?: {
    price: string
    priceCurrency: string
    url: string
    availability?: string
  }
  alternateName?: string[]
  /** Who runs the event, for the Event schema (e.g. "Zionsville Fire Department").
   *  When omitted, the schema has no organizer. */
  organizer?: string
  /** The organizer's official website, for the Event schema. Optional. */
  organizerUrl?: string
  /** Free to attend. Adds isAccessibleForFree to the Event schema. Use this
   *  instead of a $0 `offer` when there are no tickets or registration. */
  isAccessibleForFree?: boolean
  /** Card-only event. When set, the event's card (events page, homepage) and any
   *  calendar entry matched to it link here instead of /events/{slug}, and
   *  /events/{slug} redirects here. Use a section of a hub page, e.g.
   *  "/events/christmas-in-zionsville#selfies-with-santa". The anchor comes from
   *  the section heading, so update this if the heading is renamed. */
  linkTo?: string
  /** Series of separate events, each shown as its own card. A series file
   *  lists them here instead of using startDate/occurrences. Each item takes
   *  any field it leaves out (image, location, description, linkTo…) from the
   *  series. getAllEvents() turns each item into a card, showing only those
   *  in the next 14 days, up to `maxCards`. Keep `linkTo` on the series too, so
   *  /events/{slug} redirects to the combined section. */
  items?: EventSeriesItem[]
  /** Set to false to keep this event's card off the homepage. It still shows
   *  on the events page. Defaults to true. On a series, applies to every item
   *  unless an item sets its own. */
  showOnHomepage?: boolean
  /** Most cards a series shows at once. Defaults to 3. */
  maxCards?: number
  /** Set by getAllEvents() on cards made from a series: the series file's slug.
   *  Not written in frontmatter. */
  seriesSlug?: string
  /** A short follow-up event shown on this event's page after the main event,
   *  e.g. touring the People's Choice winner after Home-A-Rama. Leave the main
   *  event's own dates as they were. Through the follow-up's last day, the page
   *  shows a notice for it in place of the "ended" banner, uses its meta title
   *  and description if set, and adds its Event schema, and getAllEvents()
   *  gives it a card. The day after it ends, all of that turns off by itself. */
  relatedEvent?: RelatedEvent
}

/** See EventMeta.relatedEvent. Dates are YYYY-MM-DD; times are 24-hour "HH:MM",
 *  Indiana time, and apply to each day. */
export interface RelatedEvent {
  /** Card title and schema name. Name the main event, since a card shows only
   *  its title, e.g. "Home-A-Rama People's Choice Home Tour at Wild Air". */
  title: string
  /** Heading of the notice on the page. Defaults to `title`. Its anchor is what
   *  the card links to. */
  heading?: string
  /** The notice text on the page, and the schema description. */
  description: string
  /** One line for the card. Defaults to `description`. */
  summary?: string
  startDate: string
  /** Last day, for a follow-up that runs several days. */
  endDate?: string
  startTime?: string
  endTime?: string
  location: string
  address: string
  addressLocality?: string
  postalCode?: string
  /** Optional link shown under the notice text, e.g. the builder's site. */
  url?: string
  linkText?: string
  /** Used for the page's title tag and description while the follow-up is
   *  upcoming or on, so search results mention it. */
  metaTitle?: string
  metaDescription?: string
  /** Card image. Defaults to the main event's image. */
  image?: string
  imageAlt?: string
}

/** One event in a series. Only title, date and linkTo are required. */
export interface EventSeriesItem {
  title: string
  /** YYYY-MM-DD */
  date: string
  /** YYYY-MM-DD, for an item that runs several days (e.g. a musical). */
  endDate?: string
  linkTo?: string
  description?: string
  location?: string
  image?: string
  imageAlt?: string
  photoCredit?: string
  showOnHomepage?: boolean
}

// ─── Park ────────────────────────────────────────────────────────────────────

export type ParkDifficulty = 'easy' | 'moderate' | 'challenging'
export type ParkType = 'park' | 'trail' | 'nature-preserve' | 'nature-center'

import type { AmenityId } from '@/lib/parks'

export interface ParkMeta {
  slug: string
  name: string
  parkType: ParkType
  /** Number on the physical park sign (1-17). */
  signNumber?: number
  /** Optional 1-2 sentence description of what makes this park distinct. */
  description?: string
  /** Street address only (city/state/zip added by templates). */
  address: string
  /** Vertical position for the hero image (CSS object-position value, e.g. "center 30%").
   *  Defaults to "center 55%" when omitted. Same pattern as ArticleMeta.hero_position. */
  hero_position?: string
  lat?: number
  lng?: number
  difficulty?: ParkDifficulty
  /** e.g. "2.1 miles" */
  trailLength?: string
  /** e.g. "Paved" | "Natural surface" */
  surface?: string
  /** Amenity IDs from the shared taxonomy in lib/parks.ts. Template resolves
   *  each ID to a display label via AMENITIES[id]. */
  amenities: AmenityId[]
  /** Slug(s) of nearby businesses for internal linking */
  nearbyBusinesses?: string[]
  /** Slug(s) of nearby parks */
  nearbyParks?: string[]
  /** Optional link to an internal article for parks with a full local guide
   *  (e.g. /articles/mulberry-fields). */
  internalUrl?: string
  /** Official Town of Zionsville page URL. */
  townUrl?: string
  /** Optional URL for a park's separate dog park page (rules, membership). */
  dogParkUrl?: string
  /** Legacy field — kept for backwards compatibility. Prefer townUrl. */
  externalUrl?: string
  image?: string
  imageAlt?: string
  comingSoon?: boolean
  metaTitle: string
  metaDescription: string
}

// ─── Business ────────────────────────────────────────────────────────────────

export type BusinessCategory =
  | 'dining'
  | 'coffee'
  | 'shopping'
  | 'boutique'
  | 'services'
  | 'entertainment'
  | 'lodging'

export interface BusinessMeta {
  slug: string
  name: string
  category: BusinessCategory
  description: string
  shortDescription?: string
  address: string
  phone?: string
  website?: string
  /** ISO date string — last time listing was manually verified */
  lastVerified: string
  image?: string
  imageAlt?: string
  /** Slug(s) of nearby parks for internal linking */
  nearbyParks?: string[]
  metaTitle: string
  metaDescription: string
  area?: string
  seo_title?: string
  faqs?: Array<{
    q: string
    a: string
  }>
  /** Optional per-image alt text for the photo gallery, index-matched to
   *  zionsville-{slug}-1.jpg, -2.jpg, etc. Falls back to a generic alt if omitted. */
  galleryAlt?: string[]
  /** Optional link to the business's Google Maps / Business Profile entry,
   *  used to show live hours without hardcoding them. */
  googleMapsUrl?: string
}

// ─── Guides / Articles ──────────────────────────────────────────────────────

/** Embedded park data for articles whose subject is a real-world park.
 *  Used to emit Park schema on the article page. Field shape mirrors ParkMeta
 *  so content can migrate to /parks/[slug] without renaming when that route ships. */
export interface ArticleParkData {
  name: string
  description: string
  address: string
  lat: number
  lng: number
  amenities: string[]
  /** When true, emits isAccessibleForFree on the Park schema. */
  freeToEnter?: boolean
}

export interface ArticleMeta {
  slug: string
  title: string
  /** The <title> tag. */
  metaTitle: string
  /** The <meta name="description"> tag. */
  metaDescription: string
  /** Schema description. Optional — ArticleLayout falls back to
   *  metaDescription when this is absent. */
  description?: string
  hero_image?: string
  hero_credit?: string
  /** Vertical position for the hero image (CSS object-position value, e.g. "center 30%", "center 75%").
   *  Defaults to "center 55%" when omitted. */
  hero_position?: string
  hide_hero?: boolean
  print_hide_body?: boolean
  lastUpdated?: string
  category?: 'discovery' | 'relocation' | 'outdoors' | 'food' | 'family'
  /** Manual display order on the /articles hub. Number in tens (10, 20, 30…) so a
   *  new article can be slotted between two existing ones without renumbering.
   *  Articles without this field sort last, most recently updated first. */
  hubOrder?: number
  ctas?: Array<{ label: string; href: string }>
  /** When true, the article is hidden from the /articles hub page and any listings.
   *  The direct URL /articles/{slug} still resolves so the page can be previewed. */
  draft?: boolean
  /** When true, the article is live but left off the /articles hub page,
   *  e.g. a short-term page linked only from the school calendar. */
  hideFromHub?: boolean
  faqs?: Array<{
    q: string
    a: string
  }>
  /** Optional park data. When present, ArticleLayout emits a Park schema in addition
   *  to the standard Article schema. Used for park-subject articles before /parks/[slug] ships. */
  park?: ArticleParkData
  /** Ordered list of what a roundup article covers, emitted as ItemList schema.
   *  Use this for roundups written entirely in markdown. When the list already
   *  exists in a lib module, pass ArticleLayout's `itemList` prop instead so
   *  there is only one copy of the data. */
  itemList?: ItemListEntry[]
  /** Optional name for that list, e.g. "Fall farms near Zionsville". */
  itemListName?: string
}

/** One entry in a roundup's ItemList. `href` may be an on-page anchor
 *  ("#dulls-tree-farm"), a site path ("/events/pumpkinfest") or an absolute
 *  URL; ArticleLayout resolves the first two against the article's own URL. */
export interface ItemListEntry {
  name: string
  href?: string
  description?: string
}

// ─── Shared ──────────────────────────────────────────────────────────────────

export interface BreadcrumbItem {
  label: string
  href: string
}
