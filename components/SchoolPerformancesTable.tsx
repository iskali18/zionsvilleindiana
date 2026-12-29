'use client'

import { useMemo, useState } from 'react'
import Toggle from '@/components/ui/Toggle'
import {
  SCHOOLS,
  upcomingPerformances,
  upcomingDates,
  formatDates,
  formatTimes,
  schoolsWithPerformances,
  type Performance,
  type SchoolKey,
} from '@/lib/school-performances'

/** Sage-green label after the name of a confirmed free performance, the same
 *  as on the winter table. 'unknown' admission never gets it. */
function FreeTag() {
  return (
    <span className="ml-1.5 inline-block whitespace-nowrap rounded bg-[#EAF2E8] px-1.5 py-0.5 align-middle text-xs font-medium text-[#42633D]">
      Free
    </span>
  )
}

/** Line under the description: the school's full name, then the organizer.
 *  The school is left off when it is also the location or the organizer. */
function detailLine(p: Performance): string {
  const school = SCHOOLS[p.school].full
  const showSchool = school !== p.venue && school !== p.organizer
  return [showSchool ? school : null, p.organizer].filter(Boolean).join(' \u00b7 ')
}

interface Row {
  key: string
  label: string
  performances: Performance[]
}

/** One row per performance, soonest first. One-day performances on the same
 *  date share a date cell, as on the winter table. */
function buildRows(list: Performance[]): Row[] {
  const rows: Row[] = []
  for (const p of list) {
    const dates = upcomingDates(p)
    const label = formatDates(dates)
    const last = rows[rows.length - 1]
    if (dates.length === 1 && last && last.performances.length && last.key === dates[0] && last.label === label) {
      last.performances.push(p)
    } else {
      rows.push({ key: dates[0], label, performances: [p] })
    }
  }
  return rows
}

/** Zionsville school concerts and performances. Layout and styling follow
 *  WinterEventTable (Date · Event · Description, with the time and location
 *  under the event name). The school filter works like the school calendar's:
 *  every school starts selected; each school button turns that school on or
 *  off; "All schools" selects every school, or clears them all when every
 *  school is already selected. Only schools with an upcoming performance get
 *  a button, in SCHOOLS order. Past performances drop off by the visitor's
 *  date (see lib/school-performances.ts). */
/** Shows a summary with *asterisk* italics (show titles) rendered as <em>,
 *  so descriptions can use the same markup as the page text. */
function Summary({ text }: { text?: string }) {
  if (!text) return null
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
          <em key={i}>{part.slice(1, -1)}</em>
        ) : (
          part
        ),
      )}
    </>
  )
}

export default function SchoolPerformancesTable() {
  const schools = schoolsWithPerformances()
  // Schools the visitor has turned off. Tracking the "off" set means every
  // school starts on, including any added later.
  const [off, setOff] = useState<Set<SchoolKey>>(new Set())

  const isAllActive = schools.every((k) => !off.has(k))
  const toggleSchool = (k: SchoolKey) =>
    setOff((prev) => {
      const next = new Set(prev)
      if (next.has(k)) next.delete(k)
      else next.add(k)
      return next
    })
  const toggleAll = () => setOff(isAllActive ? new Set(schools) : new Set())

  const rows = useMemo(
    () => buildRows(upcomingPerformances().filter((p) => !off.has(p.school))),
    [off],
  )

  if (schools.length === 0) return null

  return (
    <div className="not-prose mt-6 mb-10">
      <div className="flex flex-wrap gap-2">
        <Toggle label="All schools" active={isAllActive} onClick={toggleAll} />
        {schools.map((k) => (
          <Toggle
            key={k}
            label={SCHOOLS[k].short}
            active={!off.has(k)}
            onClick={() => toggleSchool(k)}
          />
        ))}
      </div>

      {rows.length === 0 && (
        <p className="mt-6 text-sm text-stone-600">
          No performances match the selected schools. Click &ldquo;All schools&rdquo; to show them all.
        </p>
      )}

      {rows.length > 0 && (
      <div className="mt-6 overflow-hidden rounded-lg border border-stone-200">
        <table className="w-full border-collapse text-sm">
          {/* Read by screen readers and search engines, hidden on screen. */}
          <caption className="sr-only">Upcoming Zionsville school concerts and performances</caption>
          <thead>
            <tr className="border-b-2 border-stone-300 bg-stone-100 text-left">
              <th className="w-32 px-4 py-3 font-semibold text-stone-800 sm:w-44">Date</th>
              <th className="px-4 py-3 font-semibold text-stone-800">Event</th>
              <th className="hidden px-4 py-3 font-semibold text-stone-800 sm:table-cell">
                Description
              </th>
            </tr>
          </thead>
          <tbody>
            {/* One <tr> per performance, with the date cell spanning its group. */}
            {rows.map((row) =>
              row.performances.map((p, i) => {
                const detail = detailLine(p)
                return (
                  <tr
                    key={row.key + p.name}
                    className={
                      i === row.performances.length - 1
                        ? 'border-b border-stone-200 last:border-0'
                        : undefined
                    }
                  >
                    {i === 0 && (
                      <td
                        rowSpan={row.performances.length}
                        className="px-4 py-3 align-top font-medium text-stone-900"
                      >
                        {row.label}
                      </td>
                    )}
                    <td className="px-4 py-3 align-top">
                      {p.href ? (
                        <a
                          href={p.href}
                          className="font-medium text-brick-600 no-underline hover:underline"
                        >
                          {p.name}
                        </a>
                      ) : (
                        <span className="font-medium text-stone-900">{p.name}</span>
                      )}
                      {p.admission === 'free' && <FreeTag />}

                      <p className="m-0 text-xs text-stone-500">
                        {[formatTimes(p), p.venue].filter(Boolean).join(' \u00b7 ')}
                      </p>
                      {/* The third column is hidden on mobile, so its contents
                          fold in here instead. */}
                      {p.summary && (
                        <p className="m-0 text-xs text-stone-500 sm:hidden"><Summary text={p.summary} /></p>
                      )}
                      {detail && <p className="m-0 text-xs text-stone-400 sm:hidden">{detail}</p>}
                    </td>
                    <td className="hidden px-4 py-3 align-top text-sm text-stone-600 sm:table-cell">
                      <Summary text={p.summary} />
                      {detail && (
                        <span className="mt-0.5 block text-xs text-stone-400">{detail}</span>
                      )}
                    </td>
                  </tr>
                )
              }),
            )}
          </tbody>
        </table>
      </div>
      )}
    </div>
  )
}
