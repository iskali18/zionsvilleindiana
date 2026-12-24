'use client'

import { useMemo, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import RestaurantFilter from '@/components/RestaurantFilter'
import {
  MORE_FILTERS,
  NO_SELECTIONS,
  PRIMARY_FILTERS,
  curly,
  filterLocations,
  menuPageUrl,
  nameUrl,
  spokenName,
  toHref,
  type RestaurantLocation,
} from '@/lib/restaurants'

const COLUMNS = [
  { label: 'Restaurant', width: 'w-[31%]' },
  { label: 'Cuisine', width: 'w-[25%]' },
  { label: 'Dining Style', width: 'w-[18%]' },
  { label: 'Location', width: 'w-[26%]' },
]

const LINK = 'text-brick-600 hover:underline'

/** 44px touch targets for the phone list. Each one grows over plain text or
 *  padding, never over another link, so entries stay compact: the name and
 *  address reach up, the menu link reaches down. */
const TOUCH_UP = 'relative inline-flex min-h-[44px] items-end -mt-5'
const TOUCH_DOWN = 'relative inline-flex min-h-[44px] min-w-[44px] items-start -mb-6'

/** The site's own pages open in place; other sites open in a new tab. */
function DirectoryLink({
  url,
  label,
  className,
  children,
}: {
  url: string
  label?: string
  className: string
  children: ReactNode
}) {
  const href = toHref(url)
  return href.startsWith('/') ? (
    <Link href={href} aria-label={label} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>
      {children}
    </a>
  )
}

/** Restaurant name, linked when there is a page to link to. */
function Name({ l, className = '' }: { l: RestaurantLocation; className?: string }) {
  const url = nameUrl(l)
  const name = curly(l.name)
  const spoken = spokenName(l)
  return url ? (
    <DirectoryLink url={url} label={spoken !== name ? spoken : undefined} className={`${LINK} ${className}`}>
      {name}
    </DirectoryLink>
  ) : (
    <span className={`text-stone-900 ${className}`}>{name}</span>
  )
}

/** Menu link, when there is one. */
function MenuLink({ l, className = '' }: { l: RestaurantLocation; className?: string }) {
  const url = menuPageUrl(l)
  return url ? (
    <DirectoryLink
      url={url}
      label={`Menu for ${spokenName(l)}`}
      className={`${LINK} ${className}`}
    >
      Menu
    </DirectoryLink>
  ) : null
}

/** Street address, linked to Google Maps when there is a short link. */
function Address({ l, className = '' }: { l: RestaurantLocation; className?: string }) {
  return l.googleMapsUrl ? (
    <DirectoryLink url={l.googleMapsUrl} className={`${LINK} ${className}`}>
      {l.address}
    </DirectoryLink>
  ) : (
    <span>{l.address}</span>
  )
}

/** Filters and results for /restaurants. Cuisine and Dining Style always show;
 *  Area opens under "More filters". Results are a plain list on phones and
 *  a table from the md breakpoint up. Only one of the two is ever displayed, so
 *  screen readers meet each location once. */
export default function RestaurantDirectory() {
  const [selected, setSelected] = useState(NO_SELECTIONS)
  const [showMore, setShowMore] = useState(false)
  const countRef = useRef<HTMLParagraphElement>(null)

  const rows = useMemo(() => filterLocations(selected), [selected])
  const hiddenActive = MORE_FILTERS.filter((f) => selected[f.key].length > 0).length
  const filtering = Object.values(selected).some((values) => values.length > 0)

  const clear = () => {
    setSelected(NO_SELECTIONS)
    // The button disappears once nothing is filtered, so move focus to the count.
    countRef.current?.focus()
  }

  const filterControls = (filters: typeof PRIMARY_FILTERS) =>
    filters.map((f, i) => (
      <RestaurantFilter
        key={f.key}
        label={f.label}
        options={f.options}
        selected={selected[f.key]}
        onChange={(values) => setSelected((prev) => ({ ...prev, [f.key]: values }))}
        align={i % 2 === 1 ? 'right' : 'left'}
      />
    ))

  const clearButton = (
    <button
      type="button"
      onClick={clear}
      className="inline-flex min-h-[44px] items-center font-medium text-brick-600 hover:text-brick-700 hover:underline"
    >
      Clear filters
    </button>
  )

  return (
    <section aria-label="Restaurant directory" className="mt-5">
      <div className="grid grid-cols-2 items-start gap-x-4 gap-y-3 md:grid-cols-[190px_190px]">
        {filterControls(PRIMARY_FILTERS)}
      </div>

      <button
        type="button"
        onClick={() => setShowMore((v) => !v)}
        aria-expanded={showMore}
        aria-controls="more-filters"
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-brick-600 hover:text-brick-700"
      >
        More filters{hiddenActive > 0 && ` (${hiddenActive})`}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-3.5 w-3.5 transition-transform ${showMore ? 'rotate-180' : ''}`}
        >
          <path d="M3.5 6 8 10.5 12.5 6" />
        </svg>
      </button>

      <div id="more-filters" hidden={!showMore}>
        <div className="grid grid-cols-1 pb-3 md:grid-cols-[190px]">{filterControls(MORE_FILTERS)}</div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 text-sm text-stone-600">
        <p ref={countRef} tabIndex={-1} role="status" className="focus:outline-none">
          Showing <span className="font-semibold text-stone-900">{rows.length}</span>{' '}
          {rows.length === 1 ? 'restaurant' : 'restaurants'}
        </p>
        {filtering && <div className="-my-3">{clearButton}</div>}
      </div>

      {rows.length === 0 ? (
        <div className="mt-2 border-y border-stone-200 py-6 text-sm text-stone-600">
          <p>No locations match these filters.</p>
          <div className="mt-1">{clearButton}</div>
        </div>
      ) : (
        <>
          {/* Phones: one compact entry per location. */}
          <ul className="mt-2 border-t border-stone-200 md:hidden">
            {rows.map((l) => (
              <li key={l.id} className="border-b border-stone-200 py-3 text-sm leading-snug text-stone-600">
                <div className="text-base font-semibold leading-snug">
                  <Name l={l} className={TOUCH_UP} />
                </div>
                <div className="empty:hidden">
                  <MenuLink l={l} className={TOUCH_DOWN} />
                </div>
                <p className="mt-0.5 text-stone-800">
                  {curly(l.cuisine)}
                  {l.diningType && ` · ${l.diningType}`}
                </p>
                <p>{l.area}</p>
                <div>
                  <Address l={l} className={TOUCH_UP} />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-2 hidden overflow-hidden rounded-lg border border-stone-200 bg-white md:block">
            <table className="w-full table-fixed border-collapse text-sm">
              {/* Read by screen readers and search engines, hidden on screen. */}
              <caption className="sr-only">Restaurants and dining in Zionsville</caption>
              <thead>
                <tr className="border-b-2 border-stone-300 bg-stone-100 text-left">
                  {COLUMNS.map((c) => (
                    <th
                      key={c.label}
                      scope="col"
                      className={`px-4 py-2.5 font-semibold text-stone-800 ${c.width}`}
                    >
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((l) => (
                  <tr key={l.id} className="border-b border-stone-200 align-top text-stone-600 last:border-0">
                    <th scope="row" className="px-4 py-2.5 text-left font-medium">
                      <Name l={l} />
                      <span className="mt-0.5 block text-xs empty:hidden">
                        <MenuLink l={l} />
                      </span>
                    </th>
                    <td className="px-4 py-2.5">{curly(l.cuisine)}</td>
                    <td className="px-4 py-2.5">{l.diningType}</td>
                    <td className="px-4 py-2.5">
                      {l.area}
                      <span className="mt-0.5 block text-xs text-stone-500">
                        <Address l={l} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}
