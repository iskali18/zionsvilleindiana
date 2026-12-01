'use client'

import { useMemo, useState } from 'react'
import {
  SANTA_FIRE_TRUCK_ROUTES,
  SEARCH_ALIASES,
  indianaTodayIso,
  longDate,
  normalize,
  shortDate,
  type FireTruckRoute,
} from '@/lib/santa-fire-truck'

type View = 'date' | 'neighborhood'

interface Stop {
  area: string
  date: string
  time: string
  key: string
}

/** Santa's Fire Truck Ride schedule: a neighborhood search, then the schedule
 *  by date or by neighborhood (A–Z). Routes whose date has passed stay on the
 *  page, grayed, with "Santa visited" and the date. */
export default function SantaFireTruckSchedule() {
  const [view, setView] = useState<View>('neighborhood')
  const [query, setQuery] = useState('')
  const today = indianaTodayIso()
  const isPast = (date: string) => date < today

  const stops: Stop[] = useMemo(
    () =>
      SANTA_FIRE_TRUCK_ROUTES.flatMap((r) =>
        r.areas.map((area) => ({ area, date: r.date, time: r.time, key: `${r.date}-${r.time}-${area}` }))
      ),
    []
  )

  const alphabetical = useMemo(
    () => [...stops].sort((a, b) => a.area.localeCompare(b.area, 'en', { sensitivity: 'base' })),
    [stops]
  )

  const q = normalize(query)
  const matches = q
    ? stops
        .filter((s) => [s.area, ...(SEARCH_ALIASES[s.area] ?? [])].some((n) => normalize(n).includes(q)))
        // Upcoming first, then visited; date order within each.
        .sort((a, b) => Number(isPast(a.date)) - Number(isPast(b.date)) || a.date.localeCompare(b.date))
    : []

  const upcomingRoutes = SANTA_FIRE_TRUCK_ROUTES.filter((r) => !isPast(r.date))
  const pastRoutes = SANTA_FIRE_TRUCK_ROUTES.filter((r) => isPast(r.date))

  return (
    <section id="schedule-search" className="not-prose mt-6 mb-10 scroll-mt-20">
      <label htmlFor="santa-neighborhood" className="sr-only">
        Search the schedule
      </label>
      <input
        id="santa-neighborhood"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search the schedule"
        autoComplete="off"
        className="w-full max-w-md rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-900 placeholder:text-stone-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
      />

      <div aria-live="polite">
        {q && matches.length === 0 && (
          <p className="mt-4 text-sm text-stone-600">
            No match found. Your location may be listed under a different name. Refer to the{' '}
            <a
              href="https://www.facebook.com/zionsvillefiredepartment"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brick-600 hover:text-brick-700"
            >
              Zionsville Fire Department’s Facebook page
            </a>{' '}
            for updates.
          </p>
        )}
        {q && matches.length > 0 && (
          <ul className="mt-4 divide-y divide-stone-100 rounded-lg border border-stone-200 bg-white">
            {matches.map((s) => (
              <StopRow key={s.key} stop={s} past={isPast(s.date)} />
            ))}
          </ul>
        )}
      </div>

      <fieldset className="mt-8">
        <legend className="mb-2 text-sm font-semibold text-stone-800">View options:</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {(
            [
              ['neighborhood', 'By Neighborhood'],
              ['date', 'By Date'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="inline-flex cursor-pointer items-center gap-2 text-sm text-stone-800">
              <input
                type="radio"
                name="santa-view"
                value={value}
                checked={view === value}
                onChange={() => setView(value)}
                className="h-4 w-4 accent-amber-600"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {view === 'date' ? (
        <div className="mt-6">
          {upcomingRoutes.map((r) => (
            <RouteBlock key={`${r.date}-${r.time}`} route={r} past={false} />
          ))}
          {pastRoutes.length > 0 && (
            <>
              <h3 className="mt-8 mb-3 font-display text-lg font-bold text-stone-500">Earlier Routes</h3>
              {pastRoutes.map((r) => (
                <RouteBlock key={`${r.date}-${r.time}`} route={r} past />
              ))}
            </>
          )}
        </div>
      ) : (
        <ul className="mt-6 md:columns-2 md:gap-8">
          {alphabetical.map((s) => (
            <StopRow key={s.key} stop={s} past={isPast(s.date)} compact />
          ))}
        </ul>
      )}
    </section>
  )
}

function RouteBlock({ route, past }: { route: FireTruckRoute; past: boolean }) {
  return (
    <div className="border-b border-stone-200 py-4 first:pt-0">
      <p className={`m-0 font-semibold ${past ? 'text-stone-500' : 'text-stone-900'}`}>
        {longDate(route.date)} · {route.time}
      </p>
      <p className={`mt-1 mb-0 text-sm ${past ? 'text-stone-500' : 'text-stone-700'}`}>
        {route.areas.join(', ')}
      </p>
    </div>
  )
}

function StopRow({ stop, past, compact = false }: { stop: Stop; past: boolean; compact?: boolean }) {
  return (
    <li className={`break-inside-avoid ${compact ? 'py-1.5' : 'px-4 py-3'} text-sm`}>
      <span className={`font-medium ${past ? 'text-stone-500' : 'text-stone-900'}`}>{stop.area}</span>
      <span className={past ? 'text-stone-500' : 'text-stone-600'}>
        {' · '}
        {past ? `Santa visited ${shortDate(stop.date)}` : shortDate(stop.date)}
      </span>
    </li>
  )
}
