/** Zionsville Community Schools concerts and performances — the data behind
 *  the schedule table on /events/zionsville-school-performances.
 *
 *  Source of truth: the STAR Bank Performing Arts Center box office
 *  (https://zionsvillepac.ludus.com/) for anything held at the PAC. School and
 *  program calendars are a backup, or the source for events held elsewhere.
 *
 *  Keep dates and times the same as the seasonal roundups (for example
 *  lib/winter-events.ts), the Events hub and the events' own pages. Names
 *  here leave off a school prefix ("One Acts", not "ZCHS One Acts"), because
 *  each row names its school; the roundups keep the prefix.
 *
 *  A performance drops out of the table the day after its last show, in
 *  Indianapolis time. */

// ─── Schools ─────────────────────────────────────────────────────────────────

export type SchoolLevel = 'elementary' | 'middle' | 'high'

export interface School {
  /** Short name for the filter buttons, as on the school calendar. */
  short: string
  /** Full name for the table. */
  full: string
  level: SchoolLevel
}

/** The nine Zionsville Community Schools, in filter-button order: elementary
 *  schools A to Z, then middle schools A to Z, then the high school. */
export const SCHOOLS = {
  'boone-meadow': { short: 'Boone Meadow', full: 'Boone Meadow Elementary School', level: 'elementary' },
  eagle: { short: 'Eagle', full: 'Eagle Elementary School', level: 'elementary' },
  'pleasant-view': { short: 'Pleasant View', full: 'Pleasant View Elementary School', level: 'elementary' },
  stonegate: { short: 'Stonegate', full: 'Stonegate Elementary School', level: 'elementary' },
  trailside: { short: 'Trailside', full: 'Trailside Elementary School', level: 'elementary' },
  union: { short: 'Union', full: 'Union Elementary School', level: 'elementary' },
  zms: { short: 'ZMS', full: 'Zionsville Middle School', level: 'middle' },
  zwms: { short: 'ZWMS', full: 'Zionsville West Middle School', level: 'middle' },
  zchs: { short: 'ZCHS', full: 'Zionsville Community High School', level: 'high' },
} as const satisfies Record<string, School>

export type SchoolKey = keyof typeof SCHOOLS

/** School keys in filter-button order. */
export const SCHOOL_ORDER = Object.keys(SCHOOLS) as SchoolKey[]

// ─── Performances ────────────────────────────────────────────────────────────

/** Admission is deliberately three-valued. 'unknown' means it hasn't been
 *  confirmed — it is never shown as free. */
export type Admission = 'free' | 'ticketed' | 'unknown'

export interface Show {
  /** YYYY-MM-DD */
  date: string
  /** Clock time. Omit when unpublished — the table shows TBA. */
  time?: string
}

export interface Performance {
  name: string
  school: SchoolKey
  /** One entry per show. A day with two shows (a matinee and an evening
   *  show) has two entries. */
  shows: Show[]
  admission: Admission
  /** Replaces the time line built from `shows` when it can't say it well,
   *  such as a run with a matinee. */
  timeLabel?: string
  /** Where it happens, short enough for a table cell. Omit when unconfirmed. */
  venue?: string
  /** Who runs it, when that isn't the school. */
  organizer?: string
  /** One short line on what it is. Omit until the copy is supplied. */
  summary?: string
  /** The performance's own page on this site, when it has one. */
  href?: string
}

const PAC = 'STAR Bank Performing Arts Center'

export const PERFORMANCES: Performance[] = [
  {
    name: 'Mr Zionsville',
    school: 'zchs',
    shows: [{ date: '2027-01-21', time: '6:30 p.m.' }],
    admission: 'unknown',
    venue: PAC,
    summary:
      'Zionsville Community High School students take the stage for the annual Mr Zionsville competition.',
  },
  {
    name: 'One Acts',
    school: 'zchs',
    shows: [{ date: '2027-01-28', time: '7:00 p.m.' }],
    admission: 'unknown',
    venue: PAC,
    summary: 'High school theater students present an evening of short plays.',
  },
  {
    name: 'Zionsville Winter Guard Invitational',
    school: 'zchs',
    shows: [{ date: '2027-02-06', time: '9:00 a.m.\u201310:00 p.m.' }],
    admission: 'ticketed',
    venue: 'Zionsville Community High School',
    organizer: 'Zionsville Band Boosters',
    summary: 'Winter guard teams compete in choreographed routines set to music.',
    href: '/events/zionsville-winter-guard-invitational',
  },
  {
    name: 'ZSI @ Home',
    school: 'zchs',
    shows: [{ date: '2027-02-06' }],
    admission: 'unknown',
    venue: PAC,
    organizer: 'Zionsville Show Choirs',
    summary: 'Zionsville Community High School\u2019s show choirs perform for their hometown audience.',
    href: '/events/zsi-at-home',
  },
  {
    name: 'Winter Choral Concert',
    school: 'zchs',
    shows: [{ date: '2027-03-16', time: '7:00 p.m.' }],
    admission: 'unknown',
    venue: PAC,
    summary: 'An evening of vocal music featuring students from the high school\u2019s choral program.',
  },
  {
    name: 'Winter Band Concert',
    school: 'zchs',
    shows: [{ date: '2027-03-22', time: '7:00 p.m.' }],
    admission: 'unknown',
    venue: PAC,
    summary: 'The Freshman Band, Symphonic Band, and Wind Ensemble perform in the annual March concert.',
  },
  {
    name: 'Winter Orchestra Concert',
    school: 'zchs',
    shows: [{ date: '2027-03-24', time: '7:00 p.m.' }],
    admission: 'unknown',
    venue: PAC,
    summary:
      'All four ZCHS orchestras preview their competition music ahead of the Indiana State School Music Association (ISSMA) contests in April.',
  },
  {
    name: 'Spring Play',
    school: 'zchs',
    shows: [
      { date: '2027-04-15', time: '7:00 p.m.' },
      { date: '2027-04-16', time: '7:00 p.m.' },
      { date: '2027-04-17', time: '2:00 p.m.' },
      { date: '2027-04-17', time: '7:00 p.m.' },
    ],
    timeLabel: '7:00 p.m. \u00b7 Saturday matinee at 2:00 p.m.',
    admission: 'unknown',
  },
  {
    name: 'Spring Choir Concert',
    school: 'zchs',
    shows: [{ date: '2027-05-04', time: '7:00 p.m.' }],
    admission: 'unknown',
  },
  {
    name: 'Jazz, Jive, and Java',
    school: 'zchs',
    shows: [{ date: '2027-05-07', time: '7:00 p.m.' }],
    admission: 'unknown',
  },
  {
    name: 'Show Choir Finale',
    school: 'zchs',
    shows: [
      { date: '2027-05-13', time: '7:00 p.m.' },
      { date: '2027-05-14', time: '7:00 p.m.' },
      { date: '2027-05-15', time: '7:00 p.m.' },
    ],
    admission: 'unknown',
  },
  {
    name: 'Spring Senior Recognition Band Concert',
    school: 'zchs',
    shows: [{ date: '2027-05-17', time: '7:00 p.m.' }],
    admission: 'unknown',
  },
  {
    name: 'Orchestra Spring Concert & Senior Recognition',
    school: 'zchs',
    shows: [{ date: '2027-05-18', time: '7:00 p.m.' }],
    admission: 'unknown',
  },
]

// ─── Dates and times ─────────────────────────────────────────────────────────

// Same style as the rest of the site: AP months, weekdays without periods.
const MONTH = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.']
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const ONE_DAY = 86400000

/** Parsed as local time — `new Date('2027-01-21')` is UTC midnight, which lands
 *  on the previous day west of Greenwich. */
function parseDate(iso: string): Date {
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

/** The performance's show dates that haven't passed, sorted, each once. */
export function upcomingDates(p: Performance): string[] {
  const today = indianaTodayIso()
  return [...new Set(p.shows.map((s) => s.date))].filter((d) => d >= today).sort()
}

/** True while a performance has a show today or later. */
export function isUpcoming(p: Performance): boolean {
  return upcomingDates(p).length > 0
}

/** 'Thu, Jan. 21' for one date; 'Thu–Sat, April 15–17' for back-to-back
 *  dates; 'Fri, May 7 & Sat, May 15' for two separate dates; 'Select dates ·
 *  Fri, May 7 – Sat, May 15' for more than two separate dates. */
export function formatDates(dates: string[]): string {
  const ds = dates.map(parseDate)
  const day = (d: Date) => `${DAY[d.getDay()]}, ${MONTH[d.getMonth()]} ${d.getDate()}`
  if (ds.length === 1) return day(ds[0])
  const backToBack = ds.every((d, i) => i === 0 || +d - +ds[i - 1] === ONE_DAY)
  const a = ds[0]
  const b = ds[ds.length - 1]
  if (backToBack) {
    const tail =
      a.getMonth() === b.getMonth()
        ? `${MONTH[a.getMonth()]} ${a.getDate()}\u2013${b.getDate()}`
        : `${MONTH[a.getMonth()]} ${a.getDate()} \u2013 ${MONTH[b.getMonth()]} ${b.getDate()}`
    return `${DAY[a.getDay()]}\u2013${DAY[b.getDay()]}, ${tail}`
  }
  if (ds.length === 2) return `${day(a)} & ${day(b)}`
  return `Select dates \u00b7 ${day(a)} \u2013 ${day(b)}`
}

/** The time line under the name: the timeLabel when set; otherwise the time
 *  when every upcoming show shares it; TBA when no time is published. */
export function formatTimes(p: Performance): string {
  if (p.timeLabel) return p.timeLabel
  const dates = new Set(upcomingDates(p))
  const times = [...new Set(p.shows.filter((s) => dates.has(s.date)).map((s) => s.time ?? 'TBA'))]
  return times.length === 1 ? times[0] : times.join(' \u00b7 ')
}

/** Upcoming performances, soonest first. */
export function upcomingPerformances(list: Performance[] = PERFORMANCES): Performance[] {
  return list
    .filter(isUpcoming)
    .sort((x, y) => upcomingDates(x)[0].localeCompare(upcomingDates(y)[0]))
}

/** Schools with at least one upcoming performance, in filter-button order. */
export function schoolsWithPerformances(list: Performance[] = PERFORMANCES): SchoolKey[] {
  const upcoming = new Set(list.filter(isUpcoming).map((p) => p.school))
  return SCHOOL_ORDER.filter((k) => upcoming.has(k))
}
