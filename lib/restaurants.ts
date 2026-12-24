import data from './restaurants.json'

/** One row of the /restaurants directory. Every link is optional and stays
 *  null when there isn't one. All records live in lib/restaurants.json, the
 *  only place to add, edit or remove a location. */
export interface RestaurantLocation {
  id: string
  name: string
  address: string
  city: string
  state: string
  zip: string
  area: string
  cuisine: string
  /** Null when no dining style applies. */
  diningType: string | null
  businessPageUrl: string | null
  googleMapsUrl: string | null
  websiteUrl: string | null
  menuUrl: string | null
  /** Cuisine tags drive the Cuisine filter. The specialty tags aren't used. */
  tags: string[]
  /** Extra keywords for each location. Never shown on the page. */
  searchTerms: string[]
}

const compare = (a: string, b: string) => a.localeCompare(b, 'en')

/** Every location, A to Z by name, then by address. */
export const LOCATIONS: RestaurantLocation[] = [...data.locations].sort(
  (a, b) => compare(a.name, b.name) || compare(a.address, b.address)
)

const distinct = (values: string[]) => [...new Set(values)].sort(compare)

export type FilterKey = 'cuisine' | 'diningType' | 'area'
export type Selections = Record<FilterKey, string[]>

export const NO_SELECTIONS: Selections = { cuisine: [], diningType: [], area: [] }

interface Filter {
  key: FilterKey
  label: string
  options: string[]
}

/** Filters that always show, in page order. The page says "Dining Style" for
 *  the diningType field. */
export const PRIMARY_FILTERS: Filter[] = [
  { key: 'cuisine', label: 'Cuisine', options: data.filters.cuisines },
  { key: 'diningType', label: 'Dining Style', options: distinct(LOCATIONS.flatMap((l) => l.diningType ?? [])) },
]

/** Filters under "More filters". */
export const MORE_FILTERS: Filter[] = [
  { key: 'area', label: 'Area', options: distinct(LOCATIONS.map((l) => l.area)) },
]

/** Locations matching every filter in use. Within one filter, any selected
 *  value is enough. */
export function filterLocations(selected: Selections): RestaurantLocation[] {
  const matchesAny = (chosen: string[], values: string[]) =>
    chosen.length === 0 || chosen.some((c) => values.includes(c))

  return LOCATIONS.filter(
    (l) =>
      matchesAny(selected.area, [l.area]) &&
      matchesAny(selected.cuisine, l.tags) &&
      matchesAny(selected.diningType, l.diningType ? [l.diningType] : [])
  )
}

// ─── Links ───────────────────────────────────────────────────────────────────

/** Turns a full ZionsvilleIndiana.com address into the site's own route
 *  ("/businesses/auberge"). Other addresses come back unchanged. */
export function toHref(url: string): string {
  const { hostname, pathname, search, hash } = new URL(url)
  return /^(www\.)?zionsvilleindiana\.com$/.test(hostname) ? pathname + search + hash : url
}

/** Same page, ignoring "www." and a trailing slash. */
function sameDestination(a: string, b: string): boolean {
  const key = (url: string) => {
    const u = new URL(url)
    return u.hostname.replace(/^www\./, '') + u.pathname.replace(/\/$/, '') + u.search
  }
  return key(a) === key(b)
}

/** Whether a menu link opens an online ordering portal, going by its address:
 *  an "order." site, a Square store, or an "order" section of the path. */
function isOrdering(url: string): boolean {
  const { hostname, pathname } = new URL(url)
  return (
    hostname.startsWith('order.') ||
    hostname.endsWith('.square.site') ||
    /(^|[/-])order(\/|$)/.test(pathname)
  )
}

/** Where the name links: the business page here, then the restaurant's own
 *  site, or null for plain text. */
export function nameUrl(l: RestaurantLocation): string | null {
  return l.businessPageUrl ?? l.websiteUrl
}

/** Where the Menu link under the name goes, or null when there is no menu, the
 *  link is an ordering page, or the name already goes to the same page. */
export function menuPageUrl(l: RestaurantLocation): string | null {
  if (!l.menuUrl || isOrdering(l.menuUrl)) return null
  const name = nameUrl(l)
  return name && sameDestination(name, l.menuUrl) ? null : l.menuUrl
}

// ─── Display ─────────────────────────────────────────────────────────────────

/** Curly apostrophes, as in the rest of the site's copy. */
export const curly = (text: string) => text.replace(/'/g, '\u2019')

const nameCounts = new Map<string, number>()
for (const l of LOCATIONS) nameCounts.set(l.name, (nameCounts.get(l.name) ?? 0) + 1)

/** Name for screen reader labels. Restaurants with more than one location get
 *  their address too, so each branch's links are told apart. */
export function spokenName(l: RestaurantLocation): string {
  return curly(nameCounts.get(l.name)! > 1 ? `${l.name}, ${l.address}` : l.name)
}
