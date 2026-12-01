/** Christmas in Zionsville 2026 — the data behind the filterable table.
 *
 *  Single source of truth. The article's at-a-glance table is generated from
 *  this, so the two cannot drift.
 *
 *  Two shapes of event:
 *    - `dates`  discrete days. Each one is grouped into that day's row, so
 *               Selfies with Santa shows up alongside the other Dec. 5 events.
 *    - `start` + `end`  a continuous run. Gets its own row and is not repeated
 *               into the days it spans. */

export const TYPES = [
  'Family',
  'Shopping & Markets',
  'Concerts & Performances',
  'Social Events',
  'Church',
] as const

export type EventType = (typeof TYPES)[number]

/** Admission is deliberately three-valued. 'unknown' means the organiser has
 *  not published it — it must never be shown as free, and it is excluded from
 *  Free-only results rather than guessed at. */
export type Admission = 'free' | 'ticketed' | 'unknown'

export interface ChristmasEvent {
  name: string
  /** Heading anchor on the same page. */
  anchor: string
  /** Discrete dates (YYYY-MM-DD). Use this OR start/end, not both. */
  dates?: string[]
  /** Continuous run. Rendered as one row spanning the range. */
  start?: string
  end?: string
  types: EventType[]
  admission: Admission
  /** Clock time or note shown beside the name. Omit when unpublished. */
  time?: string
  /** Short label after the name, e.g. '21+'. */
  note?: string
  /** Who runs it. Shown in the detail line under the name. Omit when it is the
   *  same as `venue` — never the same name twice. */
  organizer?: string
  /** One short line on what it is. Drawn from the section below, so a reader
   *  scanning the table knows what an unfamiliar name means. */
  summary: string
  /** Where it happens, short enough for a table cell. */
  venue?: string
}

export const EVENTS: ChristmasEvent[] = [
  {
    name: 'Teeny Tiny Art Market',
    anchor: 'teeny-tiny-art-market',
    start: '2026-11-20',
    end: '2026-12-19',
    types: ['Shopping & Markets'],
    admission: 'unknown',
    time: 'Tue\u2013Sat',
    venue: 'SullivanMunce Cultural Center',
    summary: 'Original artwork measuring 6 by 6 inches or smaller',
  },
  {
    name: 'Small Business Weekend',
    anchor: 'small-business-weekend',
    start: '2026-11-27',
    end: '2026-11-29',
    types: ['Shopping & Markets'],
    admission: 'free',
    organizer: 'Zionsville Chamber of Commerce',
    venue: 'Village shops',
    summary: 'Shopping at locally owned Village businesses, with a free tote bag',
  },
  {
    name: 'Holiday Parade & Tree Lighting',
    anchor: 'holiday-parade--tree-lighting',
    dates: ['2026-11-28'],
    types: ['Family'],
    admission: 'free',
    time: '5:00\u20136:30 p.m.',
    organizer: 'Zionsville Chamber of Commerce',
    venue: 'Main Street',
    summary: 'Main Street parade followed by the town tree lighting',
  },
  {
    name: 'Santa House Selfies',
    anchor: 'selfies-with-santa',
    dates: [
      '2026-11-29',
      '2026-12-05',
      '2026-12-06',
      '2026-12-12',
      '2026-12-13',
      '2026-12-19',
      '2026-12-20',
    ],
    types: ['Family'],
    admission: 'free',
    time: '11:00 a.m.\u20133:00 p.m.',
    organizer: 'Zionsville Chamber of Commerce',
    venue: 'Santa House, Cedar & Main',
    summary: 'Photos with Santa and Mrs. Claus at the Santa House',
  },
  {
    name: 'Zionsville Community High School Orchestra Holiday Concert',
    anchor: 'zchs-holiday-concerts',
    dates: ['2026-12-01'],
    types: ['Concerts & Performances'],
    admission: 'unknown',
    time: '7:00 p.m.',
    venue: 'STAR Bank Performing Arts Center',
    summary: 'Holiday music performed by the ZCHS orchestra',
  },
  {
    name: 'Zionsville Community High School Band Holiday Concert',
    anchor: 'zchs-holiday-concerts',
    dates: ['2026-12-03'],
    types: ['Concerts & Performances'],
    admission: 'unknown',
    time: '7:00 p.m.',
    venue: 'STAR Bank Performing Arts Center',
    summary: 'Holiday music performed by the ZCHS bands',
  },
  {
    name: 'Jingle in the Park',
    anchor: 'jingle-in-the-park',
    dates: ['2026-12-04'],
    types: ['Family'],
    admission: 'ticketed',
    time: '4:00\u20136:00 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Lincoln Park',
    summary: 'Santa, live reindeer, holiday crafts and the Lincoln Park lighting; registration required',
  },
  {
    name: 'Lincoln Lights',
    anchor: 'lincoln-lights',
    start: '2026-12-04',
    end: '2027-02-14',
    types: ['Family'],
    admission: 'free',
    time: '5:30\u201311:59 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Lincoln Park',
    summary: 'Holiday lights at Lincoln Park every evening',
  },
  {
    name: 'Christmas on the Farm at Traders Point Creamery',
    anchor: 'christmas-on-the-farm-at-traders-point-creamery',
    dates: ['2026-12-05'],
    types: ['Family'],
    admission: 'ticketed',
    venue: 'Traders Point Creamery',
    summary: 'Sold out \u00b7 Farm animals, wagon rides, holiday crafts, Santa and campfires with s\u2019mores',
  },
  {
    name: 'Zionsville Show Choirs Holiday Home Tour',
    anchor: 'zionsville-show-choirs-holiday-home-tour',
    dates: ['2026-12-05'],
    types: ['Family', 'Concerts & Performances'],
    admission: 'ticketed',
    organizer: 'Zionsville Show Choirs',
    time: '10:00 a.m.\u20134:00 p.m.',
    venue: 'Private homes',
    summary: 'Fundraiser home tour with show choir performances',
  },
  {
    name: 'Tri Kappa Santa Breakfast',
    anchor: 'tri-kappa-santa-breakfast',
    dates: ['2026-12-05'],
    types: ['Family'],
    admission: 'ticketed',
    time: '9:00\u201311:00 a.m.',
    organizer: 'Zionsville Tri Kappa',
    venue: 'Main Street',
    summary: 'Family breakfast fundraiser',
  },
  {
    name: 'Winterfest Open-Air Maker\u2019s Market',
    anchor: 'winterfest-open-air-makers-market',
    dates: ['2026-12-05'],
    types: ['Shopping & Markets', 'Family'],
    admission: 'free',
    time: '9:00 a.m.\u2013noon',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Parking lot at Main & Sycamore',
    summary: 'Local makers, food trucks, seasonal music and carolers',
  },
  {
    name: 'Vintage Village Carriage Rides',
    anchor: 'vintage-village-carriage-rides',
    dates: ['2026-12-05', '2026-12-06', '2026-12-19', '2026-12-20'],
    types: ['Family'],
    admission: 'unknown',
    time: '3:00\u20135:00 p.m.',
    organizer: 'Zionsville Chamber of Commerce',
    venue: 'Santa House, Cedar & Main',
    summary: 'Horse-drawn carriage rides past historic Village homes',
  },
  {
    name: 'Village Dance Studio: Nutcracker Short & Suite',
    anchor: 'three-nutcracker-productions',
    dates: ['2026-12-06'],
    types: ['Concerts & Performances', 'Family'],
    admission: 'ticketed',
    time: '1:00 and 4:00 p.m.',
    venue: 'STAR Bank Performing Arts Center',
    summary: 'Shorter Nutcracker adaptation mixing classical ballet with jazz, modern, tap and hip-hop',
  },
  {
    name: 'Zionsville Community High School Choral Holiday Concert',
    anchor: 'zchs-holiday-concerts',
    dates: ['2026-12-08'],
    types: ['Concerts & Performances'],
    admission: 'unknown',
    time: '7:00 p.m.',
    venue: 'STAR Bank Performing Arts Center',
    summary: 'Holiday music performed by the ZCHS choirs',
  },
  {
    name: 'Ladies\u2019 Night',
    anchor: 'ladies-night',
    dates: ['2026-12-10'],
    types: ['Shopping & Markets', 'Social Events'],
    admission: 'free',
    time: '5:00\u20139:00 p.m.',
    organizer: 'Zionsville Chamber of Commerce',
    venue: 'Village shops',
    summary: 'Evening shopping with Ladies\u2019 Night specials at Village businesses',
  },
  {
    name: 'Santa\u2019s Stag Night',
    anchor: 'santas-stag-night',
    dates: ['2026-12-10'],
    types: ['Social Events'],
    admission: 'unknown',
    time: '5:00\u20139:00 p.m.',
    organizer: 'Zionsville Chamber of Commerce',
    venue: 'Zionsville Underground',
    summary: 'Evening for men with cocktails, beer, wine, and football during Ladies\u2019 Night',
  },
  {
    name: 'Central Indiana Dance Ensemble: The Nutcracker',
    anchor: 'three-nutcracker-productions',
    start: '2026-12-11',
    end: '2026-12-13',
    types: ['Concerts & Performances', 'Family'],
    admission: 'ticketed',
    time: '2:00 and 7:30 p.m.',
    venue: 'STAR Bank Performing Arts Center',
    summary: 'Full-length production of The Nutcracker by Central Indiana Dance Ensemble',
  },
  {
    name: 'Women\u2019s Christmas Tea',
    anchor: 'womens-christmas-tea',
    dates: ['2026-12-12'],
    types: ['Church'],
    admission: 'unknown',
    time: '9:00\u201311:30 a.m.',
    venue: 'Zionsville Fellowship Church',
    summary: 'Christmas brunch with hymns and personal stories for ages 12 and older',
  },
  {
    name: 'Back to Bethlehem (Walk-Through Christmas Story)',
    anchor: 'back-to-bethlehem-walk-through-christmas-story',
    dates: ['2026-12-13'],
    types: ['Family', 'Church'],
    admission: 'ticketed',
    time: '5:30\u20138:30 p.m.',
    venue: 'Zionsville Presbyterian Church',
    summary: 'Walk-through retelling of the Christmas story followed by a holiday marketplace',
  },
  {
    name: 'Santa\u2019s Fire Truck Ride',
    anchor: 'santas-fire-truck-ride',
    start: '2026-12-10',
    end: '2026-12-24',
    types: ['Family'],
    admission: 'free',
    time: '6:30 p.m. \u00b7 Saratoga 7:15 p.m. on Dec. 21',
    organizer: 'Zionsville Fire Department',
    venue: 'Neighborhoods throughout Zionsville',
    summary: 'Santa rides a fire truck through a different set of neighborhoods each evening',
  },
  {
    name: 'An Afternoon with Santa',
    anchor: 'an-afternoon-with-santa',
    dates: ['2026-12-13'],
    types: ['Family'],
    admission: 'ticketed',
    time: 'noon\u20134:00 p.m.',
    organizer: 'Morning Dove Therapeutic Riding Center',
    venue: 'The Red Barn at Traders Point Creamery',
    summary: 'Visits with Santa, cookie and ornament decorating, face painting and a hot chocolate bar',
  },
  {
    name: 'The Bethlehem Beat (Children\u2019s Musical)',
    anchor: 'the-bethlehem-beat-childrens-musical',
    dates: ['2026-12-13'],
    types: ['Family', 'Concerts & Performances', 'Church'],
    admission: 'unknown',
    time: '11:00 a.m.\u201312:30 p.m.',
    venue: 'Zionsville United Methodist Church',
    summary: 'Children\u2019s Christmas musical with a playful take on the Nativity story, including rapping shepherds',
  },
  {
    name: 'Christmas Crawl',
    anchor: 'christmas-crawl',
    dates: ['2026-12-17'],
    types: ['Shopping & Markets', 'Social Events'],
    admission: 'free',
    time: '5:00\u20139:00 p.m.',
    note: '21+',
    organizer: 'Zionsville Chamber of Commerce',
    venue: 'Main Street',
    summary: 'Shopping and dining for guests 21 and older, with an ugly sweater contest at 8 p.m.',
  },
  {
    name: 'Luminary Walk at Elm Street Green',
    anchor: 'luminary-walk-at-elm-street-green',
    dates: ['2026-12-16'],
    types: ['Family'],
    admission: 'free',
    time: '6:00\u20137:30 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Elm Street Green',
    summary: 'Evening walk along luminary-lined paths; leashed dogs welcome',
  },
  {
    name: 'Metropolitan Youth Ballet: The Nutcracker',
    anchor: 'three-nutcracker-productions',
    start: '2026-12-18',
    end: '2026-12-20',
    types: ['Concerts & Performances', 'Family'],
    admission: 'ticketed',
    time: '2:00 and 7:30 p.m.',
    venue: 'STAR Bank Performing Arts Center',
    summary: 'The Nutcracker presented by Metropolitan Youth Ballet in four performances',
  },
  {
    name: 'Winter Solstice Hike',
    anchor: 'winter-solstice-hike',
    dates: ['2026-12-21'],
    types: ['Family'],
    admission: 'free',
    time: '4:00\u20135:00 p.m.',
    organizer: 'Zionsville Parks & Recreation',
    venue: 'Carpenter Nature Preserve',
    summary: 'Guided hike on the shortest day of the year; registration required',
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

/** 'Sat, Dec. 5' */
export function formatDay(iso: string): string {
  const d = parseDate(iso)
  return `${DAY[d.getDay()]}, ${MONTH[d.getMonth()]} ${d.getDate()}`
}

/** 'Fri\u2013Sun, Dec. 11\u201313' for a short run; 'Nov. 20 \u2013 Dec. 19' for a long one.
 *  The weekday prefix only makes sense within a single week — over a month it
 *  reads as "Fridays and Saturdays" rather than the first and last day. */
export function formatRange(startIso: string, endIso: string): string {
  const a = parseDate(startIso)
  const b = parseDate(endIso)
  // Once a run has started, its first day is in the past, so show only how
  // long it continues: 'Ongoing through Dec. 19'.
  if (indianaTodayIso() > startIso && indianaTodayIso() <= endIso) {
    return `Ongoing through ${MONTH[b.getMonth()]} ${b.getDate()}`
  }
  const tail =
    a.getMonth() === b.getMonth()
      ? `${MONTH[a.getMonth()]} ${a.getDate()}\u2013${b.getDate()}`
      : `${MONTH[a.getMonth()]} ${a.getDate()} \u2013 ${MONTH[b.getMonth()]} ${b.getDate()}`
  const spansAWeekOrLess = (+b - +a) / 86400000 <= 6
  return spansAWeekOrLess ? `${DAY[a.getDay()]}\u2013${DAY[b.getDay()]}, ${tail}` : tail
}

export interface DateRow {
  /** Sort key — the first day this row covers. */
  key: string
  label: string
  events: ChristmasEvent[]
  /** A repeating event collapsed into one row (filtered view only). */
  recurring?: boolean
}

/** Dates of an event that haven't passed yet, in Indianapolis time. */
export function upcomingDates(e: ChristmasEvent): string[] {
  const today = indianaTodayIso()
  return (e.dates ?? []).filter((d) => d >= today).sort()
}

/** True while an event still has a date or run ahead of it (or under way). */
export function isUpcoming(e: ChristmasEvent): boolean {
  if (e.dates?.length) return upcomingDates(e).length > 0
  if (e.end) return e.end >= indianaTodayIso()
  return true
}

/** Minutes past midnight for the start of a `time` string, for ordering events
 *  within a day. Returns Infinity when there is no usable time, so an event
 *  whose time is unpublished sorts last rather than to the top of the morning.
 *
 *  Handles the shapes this file actually uses: '7:00 p.m.', '11:00 a.m.\u20133:00 p.m.',
 *  'noon\u20134:00 p.m.', and '5:30\u20138:30 p.m.' where the opening time carries no
 *  meridiem of its own and takes it from the closing time. */
export function startMinutes(time?: string): number {
  if (!time) return Infinity
  const t = time.toLowerCase()
  if (t.startsWith('noon')) return 12 * 60
  if (t.startsWith('midnight')) return 0

  const m = /^(\d{1,2})(?::(\d{2}))?\s*(a\.m\.|p\.m\.)?/.exec(t)
  if (!m) return Infinity

  let hour = Number(m[1])
  const mins = Number(m[2] ?? 0)
  // '5:30\u20138:30 p.m.' \u2014 the opening time borrows the meridiem that follows it.
  const meridiem = m[3] ?? /(a\.m\.|p\.m\.)/.exec(t)?.[1]
  if (!meridiem) return Infinity

  if (meridiem === 'p.m.' && hour !== 12) hour += 12
  if (meridiem === 'a.m.' && hour === 12) hour = 0
  return hour * 60 + mins
}

/** Group events into rows. Discrete dates collapse into one row per day; a
 *  continuous run keeps its own row and is not repeated into the days it
 *  spans. Rows sort by first day. */
export function buildRows(events: ChristmasEvent[] = EVENTS): DateRow[] {
  const byDay = new Map<string, ChristmasEvent[]>()
  const runs: DateRow[] = []

  for (const e of events) {
    if (e.dates?.length) {
      // Past dates drop off, as they do on the event cards.
      for (const d of upcomingDates(e)) {
        if (!byDay.has(d)) byDay.set(d, [])
        byDay.get(d)!.push(e)
      }
    } else if (e.start && e.end && isUpcoming(e)) {
      runs.push({ key: e.start, label: formatRange(e.start, e.end), events: [e] })
    }
  }

  const dayRows: DateRow[] = [...byDay.entries()].map(([iso, evs]) => ({
    key: iso,
    label: formatDay(iso),
    events: [...evs].sort((a, b) => startMinutes(a.time) - startMinutes(b.time)),
  }))

  return [...dayRows, ...runs].sort((a, b) => a.key.localeCompare(b.key))
}

/** Compact label for a collapsed recurring event: 'Nov. 29; Dec. 5\u20136, 12\u201313, 19\u201320'.
 *  Consecutive days join with an en dash; the month is stated once per group. */
export function formatDateList(isos: string[]): string {
  const ds = isos.map(parseDate).sort((a, b) => +a - +b)
  const runs: [Date, Date][] = []
  for (let i = 0; i < ds.length; i++) {
    const a = ds[i]
    while (i + 1 < ds.length && +ds[i + 1] - +ds[i] === 86400000) i++
    runs.push([a, ds[i]])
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

/** Filtered view. A recurring event collapses to a single row so the results
 *  read as a list of options rather than the same event seven times. Runs
 *  (the two Nutcrackers) are already one row each and are left alone. */
export function buildFilteredRows(events: ChristmasEvent[]): DateRow[] {
  const rows: DateRow[] = []
  for (const e of events) {
    const dates = upcomingDates(e)
    if (dates.length > 1) {
      // The dates themselves, not a count: 'Dec. 5–6; 19–20'.
      rows.push({ key: dates[0], label: formatDateList(dates), events: [e], recurring: true })
    } else if (dates.length === 1) {
      rows.push({ key: dates[0], label: formatDay(dates[0]), events: [e] })
    } else if (e.start && e.end && isUpcoming(e)) {
      rows.push({ key: e.start, label: formatRange(e.start, e.end), events: [e] })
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
