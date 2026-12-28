'use client'

import { useMemo, useState } from 'react'
import Toggle from '@/components/ui/Toggle'
import {
  TYPES,
  EVENTS,
  sortedRows,
  isUpcoming,
  type EventType,
  type SortKey,
  type SortDir,
} from '@/lib/winter-events'

const SORT_LABELS: Record<SortKey, string> = {
  date: 'Date',
  event: 'Event',
}

/** How each sort direction reads to screen readers. */
const DIR_LABELS: Record<SortKey, Record<SortDir, string>> = {
  date: { asc: 'soonest first', desc: 'latest first' },
  event: { asc: 'A to Z', desc: 'Z to A' },
}

/** Sort arrows as icons, not text characters, so search engines don't read
 *  them as part of the header. Same icons as the Christmas attractions table. */
function SortIcon({ state }: { state: 'asc' | 'desc' | 'none' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
      {state === 'asc' && <path d="M8 3v10M4 9l4 4 4-4" />}
      {state === 'desc' && <path d="M8 13V3M4 7l4-4 4 4" />}
      {state === 'none' && <path d="M5 13.5v-11M2.5 5 5 2.5 7.5 5M11 2.5v11M8.5 11 11 13.5 13.5 11" />}
    </svg>
  )
}

/** Sage-green label after the name of a confirmed free event, so visitors can
 *  scan for free events. 'unknown' admission never gets it. */
function FreeTag() {
  return (
    <span className="ml-1.5 inline-block whitespace-nowrap rounded bg-[#EAF2E8] px-1.5 py-0.5 align-middle text-xs font-medium text-[#42633D]">
      Free
    </span>
  )
}

/** Winter in Zionsville table. Filters and layout follow ChristmasEventTable;
 *  sorting follows HolidayAttractionsTable. Opens sorted by Date, soonest
 *  first, with each day's events grouped together. The Date and Event headers
 *  sort by their column, and clicking the active header again flips the
 *  direction. Sorting by Event gives each event its own row. */
export default function WinterEventTable() {
  const [types, setTypes] = useState<EventType[]>([])
  const [freeOnly, setFreeOnly] = useState(false)
  const [sortKey, setSortKey] = useState<SortKey>('date')
  const [sortDir, setSortDir] = useState<SortDir>('asc')

  const filtering = types.length > 0 || freeOnly

  const shown = useMemo(
    () =>
      EVENTS.filter(
        (e) =>
          // events whose dates have all passed drop out of the table and the count
          isUpcoming(e) &&
          // an event matches if it carries ANY selected type
          (types.length === 0 || types.some((t) => e.types.includes(t))) &&
          // 'unknown' admission never counts as free
          (!freeOnly || e.admission === 'free'),
      ),
    [types, freeOnly],
  )

  const rows = useMemo(
    () => sortedRows(shown, filtering, sortKey, sortDir),
    [shown, filtering, sortKey, sortDir],
  )

  /** First click sorts by the column (soonest first, or A to Z); clicking it
   *  again flips the direction. */
  const sortBy = (col: SortKey) => {
    if (col === sortKey) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(col)
      setSortDir('asc')
    }
  }

  const ariaSort = (col: SortKey) =>
    sortKey !== col ? 'none' : sortDir === 'asc' ? 'ascending' : 'descending'

  /** Header button that sorts the table by its column. */
  const SortHeader = ({ col }: { col: SortKey }) => {
    const isActive = sortKey === col
    return (
      <button
        type="button"
        onClick={() => sortBy(col)}
        className="inline-flex items-center gap-1.5 font-semibold text-stone-800 hover:text-brick-600"
        aria-label={
          isActive
            ? `Sorted by ${SORT_LABELS[col]}, ${DIR_LABELS[col][sortDir]}. Activate to reverse.`
            : `Sort by ${SORT_LABELS[col]}`
        }
      >
        {SORT_LABELS[col]}
        <span aria-hidden="true" className={isActive ? 'text-brick-600' : 'text-stone-400'}>
          <SortIcon state={isActive ? sortDir : 'none'} />
        </span>
      </button>
    )
  }

  const toggleType = (t: EventType) =>
    setTypes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))

  /** Number of events. Each event has one row, whatever its number of dates. */
  const count = shown.length

  return (
    <section id="schedule" className="not-prose mt-12 mb-10 scroll-mt-20">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 m-0">
        Winter Event Schedule
      </h2>
      <p className="mt-1.5 mb-5 text-stone-600">
        Filter by event type or show events with free admission.
      </p>

      <div className="flex flex-wrap gap-2">
        {/* Only types with at least one upcoming event, so a filter never
            comes up empty once its events have passed. */}
        {TYPES.filter((t) => EVENTS.some((e) => isUpcoming(e) && e.types.includes(t))).map((t) => (
          <Toggle
            key={t}
            label={t}
            active={types.includes(t)}
            onClick={() => toggleType(t)}
            accent="amber"
          />
        ))}
        <Toggle
          label="Free events and activities"
          active={freeOnly}
          onClick={() => setFreeOnly((v) => !v)}
          accent="amber"
        />
      </div>

      <p className="mt-4 mb-0 text-sm text-stone-600" aria-live="polite">
        <span className="font-semibold text-stone-900">{count}</span>{' '}
        {count === 1 ? 'event' : 'events'}
        {filtering && (
          <>
            {' \u00b7 '}
            <button
              type="button"
              onClick={() => {
                setTypes([])
                setFreeOnly(false)
              }}
              className="font-medium text-brick-600 hover:text-brick-700"
            >
              Clear filters
            </button>
          </>
        )}
      </p>

      {rows.length === 0 ? (
        <p className="mt-6 rounded-lg border border-stone-200 bg-white px-5 py-6 text-center text-sm text-stone-500">
          No events match those filters.
        </p>
      ) : (
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-200">
          <table className="w-full border-collapse text-sm">
            {/* Read by screen readers and search engines, hidden on screen. */}
            <caption className="sr-only">Winter events in Zionsville</caption>
            <thead>
              <tr className="border-b-2 border-stone-300 bg-stone-100 text-left">
                <th
                  className="w-32 px-4 py-3 font-semibold text-stone-800 sm:w-44"
                  aria-sort={ariaSort('date')}
                >
                  <SortHeader col="date" />
                </th>
                <th
                  className="px-4 py-3 font-semibold text-stone-800"
                  aria-sort={ariaSort('event')}
                >
                  <SortHeader col="event" />
                </th>
                <th className="hidden px-4 py-3 font-semibold text-stone-800 sm:table-cell">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {/* One <tr> per event, with the date cell spanning its group. */}
              {rows.map((row) =>
                row.events.map((e, i) => (
                  <tr
                    key={row.key + e.name}
                    className={
                      i === row.events.length - 1
                        ? 'border-b border-stone-200 last:border-0'
                        : undefined
                    }
                  >
                    {i === 0 && (
                      <td
                        rowSpan={row.events.length}
                        className="px-4 py-3 align-top font-medium text-stone-900"
                      >
                        {row.label}
                      </td>
                    )}
                    <td className="px-4 py-3 align-top">
                      {/* Events with their own page link to it in a new tab, so
                          the filtered table stays open; events with a section
                          on this page jump there; the rest show as plain text. */}
                      {e.href || e.anchor ? (
                        <a
                          href={e.href ?? `#${e.anchor}`}
                          {...(e.href ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="font-medium text-brick-600 no-underline hover:underline"
                        >
                          {e.name}
                        </a>
                      ) : (
                        <span className="font-medium text-stone-900">{e.name}</span>
                      )}
                      {e.note && <span className="ml-1.5 text-xs text-stone-500">{e.note}</span>}
                      {e.admission === 'free' && <FreeTag />}

                      <p className="m-0 text-xs text-stone-500">
                        {[e.time, e.venue].filter(Boolean).join(' · ')}
                      </p>
                      {/* The third column is hidden on mobile, so its contents
                          fold in here instead. */}
                      <p className="m-0 text-xs text-stone-500 sm:hidden">{e.summary}</p>
                      {e.organizer && (
                        <p className="m-0 text-xs text-stone-400 sm:hidden">{e.organizer}</p>
                      )}
                    </td>
                    <td className="hidden px-4 py-3 align-top text-sm text-stone-600 sm:table-cell">
                      {e.summary}
                      {e.organizer && (
                        <span className="mt-0.5 block text-xs text-stone-400">{e.organizer}</span>
                      )}
                    </td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
