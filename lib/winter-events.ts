/** Winter in Zionsville 2026–2027 — the data behind the filterable table.
 *
 *  Same shape and helpers as lib/christmas-events.ts, with three differences:
 *    - `anchor` is optional. An event without its own section on the page
 *      shows as plain text instead of a link.
 *    - Long runs show weekdays ('Sat, Jan. 23 – Sat, Feb. 20').
 *    - `listLabel` replaces the collapsed date list in the filtered view, e.g.
 *      'Fri–Sat, Feb. 5–6 and 12–13' for Fireside Nights.
 *
 *  Two shapes of event:
 *    - `dates`  discrete days. Each one is grouped into that day's row.
 *    - `start` + `end`  a continuous run. Gets its own row and is not repeated
 *               into the days it spans. */

export const TYPES = [
  'Family & Kids',
  'Shopping',
  'Performances',
  'Arts & Classes',
  'Outdoors & Nature',
  'Valentine\u2019s Day',
  'Community & Fundraisers',
] as const

export type EventType = (typeof TYPES)[number]

/** Admission is deliberately three-valued. 'unknown' means the organizer has
 *  not published it — it must never be shown as free, and it is excluded from
 *  Free-only results rather than guessed at. */
export type Admission = 'free' | 'ticketed' | 'unknown'

export interface WinterEvent {
  name: string
  /** Heading anchor on the same page. Omit when the event has no section. */
  anchor?: string
  /** The event's own page, on this site or the organizer's. Used instead of
   *  `anchor` for the link. */
  href?: string
  /** Discrete dates (YYYY-MM-DD). Use this OR start/end, not both. */
  dates?: string[]
  /** Continuous run. Rendered as one row spanning the range. */
  start?: string
  end?: string
  /** Replaces the run's date label in the table. `end` still decides when
   *  the row drops off. */
  dateLabel?: string
  /** Replaces the collapsed date list for a repeating event in the filtered
   *  view. */
  listLabel?: string
  types: EventType[]
  admission: Admission
  /** Clock time shown under the name. Omit when unpublished. */
  time?: string
  /** Short label after the name. */
  note?: string
  /** Who runs it. Omit when it is the same as `venue`. */
  organizer?: string
  /** One short line on what it is. */
  summary: string
  /** Where it happens, short enough for a table cell. */
  venue?: string
}

export const EVENTS: WinterEvent[] = [
  {
    name: 'Lincoln Lights',
    anchor: 'lincoln-lights',
    start: '2026-12-04',
    end: '2027-02-14',
    dateLabel: 'Through Sun, Feb. 14',
    types: ['Family & Kids', 'Outdoors & Nature'],
    admission: 'free',
    time: '5:30\u201311:59 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Lincoln Park',
    summary:
      'Seasonal lights illuminate the trees and gazebo at Lincoln Park each evening through Valentine\u2019s Day.',
  },
  {
    name: 'Luminary Walk at Overley-Worman Park',
    anchor: 'luminary-walk-at-overley-worman-park',
    href: '/events/luminary-walk-overley-worman-park',
    dates: ['2026-12-29'],
    types: ['Family & Kids', 'Outdoors & Nature'],
    admission: 'free',
    time: '6:00\u20137:30 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    summary: 'Luminaries line the trail for an evening walk through the park.',
  },
  {
    name: 'Noon Year\u2019s Eve',
    anchor: 'noon-years-eve',
    href: '/events/noon-years-eve',
    dates: ['2026-12-31'],
    types: ['Family & Kids'],
    admission: 'ticketed',
    time: '11:00 a.m.\u20131:00 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Zionsville Town Hall',
    summary: 'Sold out \u00b7 Children celebrate the new year with activities and a countdown to noon.',
  },
  {
    name: 'First Day Bird Hike',
    anchor: 'first-day-bird-hike',
    dates: ['2027-01-01'],
    types: ['Outdoors & Nature'],
    admission: 'free',
    time: '10:30 a.m.\u2013noon',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Carpenter Nature Preserve',
    summary:
         'Sold out \u00b7 Local birders lead a New Year\u2019s Day hike to observe winter birds at Carpenter Nature Preserve.',
  },
  {
    name: 'Winterfest Puzzle Competition',
    anchor: 'winterfest-puzzle-competition',
    dates: ['2027-01-07'],
    types: ['Community & Fundraisers'],
    admission: 'ticketed',
    time: '6:00\u20138:00 p.m.',
    venue: 'COhatch Zionsville',
    organizer: 'Zionsville Parks & Recreation',
    summary: 'Sold out \u00b7 Teams of up to four race to complete a 500-piece jigsaw puzzle.',
  },
  {
    name: 'The Big Note: Indianapolis Symphony Orchestra',
    anchor: 'the-big-note-indianapolis-symphony-orchestra',
    dates: ['2027-01-15'],
    types: ['Family & Kids', 'Performances'],
    admission: 'free',
    time: '11:00\u201311:30 a.m.',
    venue: 'Hussey-Mayfield Memorial Public Library',
    summary:
      'Orchestra musicians present a musical story about a young boy searching for a note he heard at a concert.',
  },
  {
    name: 'Mr. Zionsville',
    href: 'https://zionsvillepac.ludus.com/',
    anchor: 'zionsville-community-high-school-performances',
    dates: ['2027-01-21'],
    types: ['Performances'],
    admission: 'ticketed',
    time: '6:30 p.m.',
    venue: 'STAR Bank Performing Arts Center',
    summary:
      'Zionsville Community High School students take the stage for the annual Mr. Zionsville competition.',
  },
  {
    name: 'First Come, First Hung Art Exhibition',
    anchor: 'first-come-first-hung-art-exhibition',
    href: '/events/first-come-first-hung',
    start: '2027-01-23',
    end: '2027-02-20',
    types: ['Arts & Classes'],
    admission: 'unknown',
    venue: 'SullivanMunce Cultural Center',
    summary:
      'The annual open art exhibition features original artwork by artists of all ages and skill levels.',
  },
  {
    name: 'Coffee and Canvas',
    anchor: 'coffee-and-canvas',
    dates: ['2027-01-26'],
    types: ['Arts & Classes'],
    admission: 'ticketed',
    time: '5:00\u20136:30 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Zionsville Nature Center',
    summary: 'Participants paint a snowy landscape while enjoying coffee or hot cocoa.',
  },
  {
    name: 'One Acts',
    href: 'https://zionsvillepac.ludus.com/',
    anchor: 'zionsville-community-high-school-performances',
    dates: ['2027-01-28'],
    types: ['Performances'],
    admission: 'unknown',
    time: '7:00 p.m.',
    venue: 'STAR Bank Performing Arts Center',
    organizer: 'Zionsville Community High School',
    summary: 'High school theater students present an evening of short plays.',
  },
  {
    name: 'Zionsville Puzzle Swap',
    anchor: 'zionsville-puzzle-swap',
    href: '/events/puzzle-swap',
    dates: ['2027-01-30'],
    types: ['Community & Fundraisers'],
    admission: 'free',
    time: '9:00\u201311:00 a.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Zionsville Town Hall',
    summary: 'Participants exchange gently used jigsaw puzzles contributed before the event.',
  },
  {
    name: 'Birds and Brews: Mating Rituals',
    anchor: 'birds-and-brews-mating-rituals',
    dates: ['2027-02-04'],
    types: ['Outdoors & Nature'],
    admission: 'ticketed',
    time: '6:00\u20138:00 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'COhatch Zionsville',
    summary:
      'An evening discussion explores wildlife courtship rituals, with drinks from Klooz Brews.',
  },
  {
    name: 'Fireside Nights',
    anchor: 'fireside-nights',
    href: '/events/fireside-nights',
    dates: ['2027-02-05', '2027-02-06', '2027-02-12', '2027-02-13'],
    listLabel: 'Fri\u2013Sat, Feb. 5\u20136 and 12\u201313',
    types: ['Family & Kids', 'Outdoors & Nature'],
    admission: 'ticketed',
    time: 'Sessions at 4, 5, 6, and 7 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Lincoln Park',
    summary:
      'Groups of up to six can reserve a private igloo for 45 minutes at Lincoln Park during the final two weekends of Lincoln Lights.',
  },
  {
    name: 'Zionsville Winter Guard Invitational',
    href: 'https://www.ihscga.org/event/ihscga-2027-week-3-zionsville-contest/',
    dates: ['2027-02-06'],
    types: ['Performances'],
    admission: 'ticketed',
    time: '9:00 a.m.\u201310:00 p.m.',
    venue: 'Zionsville Community High School',
    organizer: 'Zionsville Band Boosters',
    summary: 'Winter guard teams compete in choreographed routines set to music.',
  },
  {
    name: 'ZSI @ Home',
    href: 'https://fliphtml5.com/voctp/424587_HomeTour_TicketBook/3/',
    dates: ['2027-02-06'],
    types: ['Performances'],
    admission: 'unknown',
    time: 'Time TBD',
    venue: 'STAR Bank Performing Arts Center',
    organizer: 'Zionsville Show Choirs',
    summary:
      'Zionsville Community High School\u2019s show choirs perform for their hometown audience.',
  },
  {
    name: 'Groundhog 7-Miler/5-Miler',
    anchor: 'groundhog-7-miler5-miler',
    href: '/events/groundhog-7-miler',
    dates: ['2027-02-07'],
    types: ['Outdoors & Nature', 'Community & Fundraisers'],
    admission: 'free',
    time: '1:00 p.m.',
    organizer: 'Indy Runners',
    venue: 'Zionsville Community High School',
    summary:
      'Runners compete in five- and seven-mile races along the Rail Trail, with donations benefiting the Zionsville Food Pantry.',
  },
  {
    name: 'Coffee and Canvas: Couples Painting',
    anchor: 'coffee-and-canvas-couples-painting',
    dates: ['2027-02-10'],
    types: ['Arts & Classes', 'Valentine\u2019s Day'],
    admission: 'ticketed',
    time: '5:30\u20137:00 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Zionsville Nature Center',
    summary: 'Couples create two complementary paintings inspired by love in nature.',
  },
  {
    name: 'Valentine Luminary Walk',
    anchor: 'valentine-luminary-walk',
    href: '/events/luminary-walks-elm-street-green',
    dates: ['2027-02-14'],
    types: ['Family & Kids', 'Outdoors & Nature', 'Valentine\u2019s Day'],
    admission: 'free',
    time: '6:00\u20137:30 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Elm Street Green',
    summary:
      'Luminaries illuminate the walking paths at Elm Street Green on Valentine\u2019s evening.',
  },
  {
    name: 'SFZ Concert Series: Haewon Yang',
    anchor: 'sfz-concert-series-haewon-yang',
    href: '/events/sfz-concert-series',
    dates: ['2027-02-21'],
    types: ['Performances'],
    admission: 'unknown',
    time: '4:00 p.m.',
    venue: 'St. Francis In-The-Fields Episcopal Church',
    summary:
      'Pianist Haewon Yang presents a solo recital of works by Florence Price, Clara Schumann, Mel Bonis, and Fanny Mendelssohn Hensel.',
  },
  {
    name: 'ZEF Trivia Night',
    anchor: 'zef-trivia-night',
    dates: ['2027-02-26'],
    types: ['Community & Fundraisers'],
    admission: 'unknown',
    time: 'Time TBD',
    venue: 'Location TBD',
    organizer: 'Zionsville Education Foundation',
    summary:
      'Teams compete in a trivia fundraiser supporting educational grants for Zionsville Community Schools.',
  },
  {
    name: 'Sip, Stroll & Shop: College Spirit',
    anchor: 'sip-stroll--shop-college-spirit',
    href: '/events/sip-stroll-and-shop',
    dates: ['2027-03-11'],
    types: ['Shopping'],
    admission: 'free',
    time: '4:00\u20138:00 p.m.',
    organizer: 'Main Street Zionsville',
    venue: 'Downtown Zionsville',
    summary:
      'Downtown shops host an evening of shopping and refreshments. Attendees are encouraged to wear their favorite college colors.',
  },
  {
    name: 'Winter Choral Concert',
    href: 'https://zionsvillepac.ludus.com/',
    anchor: 'zionsville-community-high-school-performances',
    dates: ['2027-03-16'],
    types: ['Performances'],
    admission: 'unknown',
    time: '7:00 p.m.',
    venue: 'STAR Bank Performing Arts Center',
    organizer: 'Zionsville Community High School',
    summary:
      'An evening of vocal music featuring students from the high school\u2019s choral program.',
  },
  {
    name: 'Winter Band Concert',
    href: 'https://zionsvillepac.ludus.com/',
    anchor: 'zionsville-community-high-school-performances',
    dates: ['2027-03-22'],
    types: ['Performances'],
    admission: 'unknown',
    time: '7:00 p.m.',
    venue: 'STAR Bank Performing Arts Center',
    organizer: 'Zionsville Community High School',
    summary:
      'The Freshman Band, Symphonic Band, and Wind Ensemble perform in the annual March concert.',
  },
  {
    name: 'Winter Orchestra Concert',
    href: 'https://zionsvillepac.ludus.com/',
    anchor: 'zionsville-community-high-school-performances',
    dates: ['2027-03-24'],
    types: ['Performances'],
    admission: 'ticketed',
    time: '7:00 p.m.',
    venue: 'STAR Bank Performing Arts Center',
    organizer: 'Zionsville Community High School',
    summary:
      'All four high school orchestras preview their competition music ahead of the Indiana State School Music Association (ISSMA) contests in April.',
  },
]

// Same style as the rest of the site: AP months, weekdays without periods.
const MONTH = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.']
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/** Parsed as local time — `new Date('2026-12-05')` is UTC midnight, which lands
 *  on the previous day west of Greenwich. */
export function parseDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** Today's date in Indianapolis as YYYY-MM-DD, so the table reads the same on
 *  the server (UTC) and in the browser. */
function indianaTodayIso(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Indiana/Indianapolis',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

/** 'Sat, Jan. 30' */
export function formatDay(iso: string): string {
  const d = parseDate(iso)
  return `${DAY[d.getDay()]}, ${MONTH[d.getMonth()]} ${d.getDate()}`
}

/** 'Fri–Sun, Feb. 5–7' for a run of a week or less; 'Sat, Jan. 23 – Sat, Feb. 20'
 *  for a longer one. Every label carries a weekday, as roundup dates must. */
export function formatRange(startIso: string, endIso: string): string {
  const a = parseDate(startIso)
  const b = parseDate(endIso)
  // Once a run has started, its first day is in the past, so show only how
  // long it continues: 'Ongoing through Sat, Feb. 20'.
  if (indianaTodayIso() > startIso && indianaTodayIso() <= endIso) {
    return `Ongoing through ${formatDay(endIso)}`
  }
  const spansAWeekOrLess = (+b - +a) / 86400000 <= 6
  if (spansAWeekOrLess) {
    const tail =
      a.getMonth() === b.getMonth()
        ? `${MONTH[a.getMonth()]} ${a.getDate()}\u2013${b.getDate()}`
        : `${MONTH[a.getMonth()]} ${a.getDate()} \u2013 ${MONTH[b.getMonth()]} ${b.getDate()}`
    return `${DAY[a.getDay()]}\u2013${DAY[b.getDay()]}, ${tail}`
  }
  return `${formatDay(startIso)} \u2013 ${formatDay(endIso)}`
}

export interface DateRow {
  /** Sort key — the first day this row covers. */
  key: string
  label: string
  events: WinterEvent[]
  /** A repeating event collapsed into one row (filtered view only). */
  recurring?: boolean
}

/** Dates of an event that haven't passed yet, in Indianapolis time. */
export function upcomingDates(e: WinterEvent): string[] {
  const today = indianaTodayIso()
  return (e.dates ?? []).filter((d) => d >= today).sort()
}

/** True while an event still has a date or run ahead of it (or under way). */
export function isUpcoming(e: WinterEvent): boolean {
  if (e.dates?.length) return upcomingDates(e).length > 0
  if (e.end) return e.end >= indianaTodayIso()
  return true
}

/** Minutes past midnight for the start of a `time` string, for ordering events
 *  within a day. Returns Infinity when there is no usable time, so an event
 *  whose time is unpublished sorts last rather than to the top of the morning.
 *
 *  Handles '7:00 p.m.', '11:00 a.m.–1:00 p.m.', '10:30 a.m.–noon', 'noon–4:00 p.m.',
 *  and '5:30–8:30 p.m.', where the opening time takes its meridiem from the
 *  closing time. */
export function startMinutes(time?: string): number {
  if (!time) return Infinity
  const t = time.toLowerCase()
  if (t.startsWith('noon')) return 12 * 60
  if (t.startsWith('midnight')) return 0

  const m = /^(\d{1,2})(?::(\d{2}))?\s*(a\.m\.|p\.m\.)?/.exec(t)
  if (!m) return Infinity

  let hour = Number(m[1])
  const mins = Number(m[2] ?? 0)
  const meridiem = m[3] ?? /(a\.m\.|p\.m\.)/.exec(t)?.[1]
  if (!meridiem) return Infinity

  if (meridiem === 'p.m.' && hour !== 12) hour += 12
  if (meridiem === 'a.m.' && hour === 12) hour = 0
  return hour * 60 + mins
}

/** Group events into rows. Discrete dates collapse into one row per day; a
 *  continuous run keeps its own row and is not repeated into the days it
 *  spans. Rows sort by first day. */
export function buildRows(events: WinterEvent[] = EVENTS): DateRow[] {
  const byDay = new Map<string, WinterEvent[]>()
  const runs: DateRow[] = []

  for (const e of events) {
    if (e.dates?.length) {
      // Past dates drop off, as they do on the event cards.
      for (const d of upcomingDates(e)) {
        if (!byDay.has(d)) byDay.set(d, [])
        byDay.get(d)!.push(e)
      }
    } else if (e.start && e.end && isUpcoming(e)) {
      runs.push({ key: e.start, label: e.dateLabel ?? formatRange(e.start, e.end), events: [e] })
    }
  }

  const dayRows: DateRow[] = [...byDay.entries()].map(([iso, evs]) => ({
    key: iso,
    label: formatDay(iso),
    events: [...evs].sort((a, b) => startMinutes(a.time) - startMinutes(b.time)),
  }))

  return [...dayRows, ...runs].sort((a, b) => a.key.localeCompare(b.key))
}

/** Compact label for a collapsed recurring event: 'Feb. 5–6; 12–13'.
 *  Consecutive days join with an en dash; the month is stated once per group.
 *  Used only when the event has no `listLabel`. */
export function formatDateList(isos: string[]): string {
  const ds = isos.map(parseDate).sort((a, b) => +a - +b)
  const runs: [Date, Date][] = []
  for (let i = 0; i < ds.length; i++) {
    const a = ds[i]
    while (i + 1 < ds.length && +ds[i + 1] - +ds[i] === 86400000) i++
    runs.push([a, ds[i]])
  }
  // One unbroken run of days reads as a range, so it gets its weekdays:
  // 'Fri–Sat, Feb. 12–13'.
  if (runs.length === 1) {
    const [a, b] = runs[0]
    const iso = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    return formatRange(iso(a), iso(b))
  }
  let lastMonth = -1
  return runs
    .map(([a, b]) => {
      const head = a.getMonth() === lastMonth ? `${a.getDate()}` : `${MONTH[a.getMonth()]} ${a.getDate()}`
      lastMonth = b.getMonth()
      if (+a === +b) return head
      return a.getMonth() === b.getMonth()
        ? `${head}\u2013${b.getDate()}`
        : `${head} \u2013 ${MONTH[b.getMonth()]} ${b.getDate()}`
    })
    .join('; ')
}

/** One row per event, each with its own date label, in the order given.
 *  Used when the table is sorted by Event, where a day's events can't stay
 *  grouped together. */
function rowPerEvent(events: WinterEvent[]): DateRow[] {
  const rows: DateRow[] = []
  for (const e of events) {
    const dates = upcomingDates(e)
    if (dates.length > 1) {
      const label =
        e.listLabel && dates.length === e.dates!.length ? e.listLabel : formatDateList(dates)
      rows.push({ key: dates[0], label, events: [e], recurring: true })
    } else if (dates.length === 1) {
      rows.push({ key: dates[0], label: formatDay(dates[0]), events: [e] })
    } else if (e.start && e.end && isUpcoming(e)) {
      rows.push({ key: e.start, label: e.dateLabel ?? formatRange(e.start, e.end), events: [e] })
    }
  }
  return rows
}

export type SortKey = 'date' | 'event'
export type SortDir = 'asc' | 'desc'

/** Rows for the table in the chosen order.
 *    - Date, ascending: one row per event, soonest first. Single-day events on
 *      the same day share a date cell.
 *    - Date, descending: the same rows, latest first. Events within a day keep
 *      their time order.
 *    - Event: one row per event, A to Z or Z to A by name. */
export function sortedRows(
  events: WinterEvent[],
  filtering: boolean,
  key: SortKey,
  dir: SortDir,
): DateRow[] {
  if (key === 'event') {
    const byName = [...events].sort((a, b) => a.name.localeCompare(b.name))
    if (dir === 'desc') byName.reverse()
    return rowPerEvent(byName)
  }
  // One row per event, filtered or not: an event with several dates shows
  // once, with all its dates in the date cell.
  void filtering
  const rows = buildFilteredRows(events)
  return dir === 'desc' ? rows.reverse() : rows
}

/** Filtered view. A recurring event collapses to a single row so the results
 *  read as a list of options rather than the same event four times. */
export function buildFilteredRows(events: WinterEvent[]): DateRow[] {
  const rows: DateRow[] = []
  for (const e of events) {
    const dates = upcomingDates(e)
    if (dates.length > 1) {
      // listLabel only while every date is still ahead; once one has passed,
      // the generated list shows just the dates that remain.
      const label =
        e.listLabel && dates.length === e.dates!.length ? e.listLabel : formatDateList(dates)
      rows.push({ key: dates[0], label, events: [e], recurring: true })
    } else if (dates.length === 1) {
      rows.push({ key: dates[0], label: formatDay(dates[0]), events: [e] })
    } else if (e.start && e.end && isUpcoming(e)) {
      rows.push({ key: e.start, label: e.dateLabel ?? formatRange(e.start, e.end), events: [e] })
    }
  }
  // merge single-date rows that fall on the same day
  const merged = new Map<string, DateRow>()
  const out: DateRow[] = []
  for (const r of rows) {
    if (r.recurring || r.events[0].start) { out.push(r); continue }
    const hit = merged.get(r.key)
    if (hit) {
      hit.events.push(...r.events)
      hit.events.sort((a, b) => startMinutes(a.time) - startMinutes(b.time))
    }
    else { merged.set(r.key, r); out.push(r) }
  }
  return out.sort((a, b) => a.key.localeCompare(b.key))
}
