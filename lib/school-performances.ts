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
  /** Clock time. Omit when unpublished — the table shows "Time TBD". */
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
  /** Where it happens, short enough for a table cell. Omit when
   *  no source gives it. */
  venue?: string
  /** Who runs it, when that isn't the school. */
  organizer?: string
  /** One short line on what it is. Omit until the copy is supplied. */
  summary?: string
  /** Where the name links: the performance's own page on this site, or its
   *  section on the school performances page ("#anchor"). */
  href?: string
}

const PAC = 'STAR Bank Performing Arts Center'

export const PERFORMANCES: Performance[] = [
  {
    name: 'Mr. Zionsville',
    school: 'zchs',
    shows: [
      { date: '2027-01-21', time: '6:30 p.m.' },
    ],
    admission: 'ticketed',
    venue: PAC,
    summary:
      'Seniors compete for the title of Mr. Zionsville in a talent show modeled on a pageant.',
    href: '#mr-zionsville',
  },
  {
    name: 'One Acts',
    school: 'zchs',
    shows: [
      { date: '2027-01-28', time: '7:00 p.m.' },
    ],
    admission: 'unknown',
    venue: PAC,
    summary:
      'High school theater students present an evening of one-act plays.',
    href: '#one-acts',
  },
  {
    name: 'Zionsville Winter Guard Invitational',
    school: 'zchs',
    shows: [
      { date: '2027-02-06', time: '9:00 a.m.\u201310:00 p.m.' },
    ],
    admission: 'ticketed',
    venue: 'Zionsville Community High School',
    summary:
      'Winter guard teams compete in an Indiana High School Color Guard Association contest.',
    href: '#zionsville-winter-guard-invitational',
  },
  {
    name: 'ZSI @ Home',
    school: 'zchs',
    shows: [
      { date: '2027-02-06' },
    ],
    admission: 'unknown',
    venue: PAC,
    summary:
      'February 6 is a home date on the Zionsville Show Choirs competition calendar.',
    href: '#zionsville-show-choirs--zsi--home',
  },
  {
    name: 'Something Rotten! JR.',
    school: 'zms',
    shows: [
      { date: '2027-03-12' },
      { date: '2027-03-13' },
    ],
    admission: 'unknown',
    summary:
      'In Shakespeare\u2019s London, brothers Nick and Nigel Bottom are struggling to write a hit play.',
    href: '#zionsville-middle-school--something-rotten-jr',
  },
  {
    name: 'Beetlejuice JR.',
    school: 'zwms',
    shows: [
      { date: '2027-03-12', time: '7:00 p.m.' },
      { date: '2027-03-13', time: '2:00 p.m.' },
      { date: '2027-03-13', time: '7:00 p.m.' },
    ],
    timeLabel: 'Friday 7:00 p.m. \u00b7 Saturday 2:00 and 7:00 p.m.',
    admission: 'unknown',
    venue: 'Zionsville West Middle School',
    summary:
      'Lydia Deetz discovers that two ghosts still live in her family\u2019s new home.',
    href: '#zionsville-west-middle-school--beetlejuice-jr',
  },
  {
    name: 'Fifth and Seventh Grade Choir Adjudication Concert',
    school: 'zwms',
    shows: [
      { date: '2027-03-16', time: '6:30 p.m.' },
    ],
    admission: 'unknown',
    venue: 'Zionsville West Middle School',
    summary:
      'Zionsville West\u2019s fifth and seventh grade choirs sing for judges who evaluate each group\u2019s performance and give the singers feedback.',
    href: '#fifth-and-seventh-grade-choir-adjudication-concert',
  },
  {
    name: 'Sixth and Eighth Grade Choir Adjudication Concert',
    school: 'zwms',
    shows: [
      { date: '2027-03-16', time: '7:35 p.m.' },
    ],
    admission: 'unknown',
    venue: 'Zionsville West Middle School',
    summary:
      'The sixth and eighth grade choirs at Zionsville West perform their concert selections for judges.',
    href: '#sixth-and-eighth-grade-choir-adjudication-concert',
  },
  {
    name: 'Winter Choral Concert',
    school: 'zchs',
    shows: [
      { date: '2027-03-16', time: '7:00 p.m.' },
    ],
    admission: 'unknown',
    venue: PAC,
    summary:
      'High school choirs perform their winter concert selections.',
    href: '#winter-choral-concert',
  },
  {
    name: 'Disney\u2019s Aladdin JR.',
    school: 'pleasant-view',
    shows: [
      { date: '2027-03-18', time: '5:30 p.m.' },
      { date: '2027-03-18', time: '7:30 p.m.' },
      { date: '2027-03-19', time: '5:30 p.m.' },
      { date: '2027-03-19', time: '7:30 p.m.' },
      { date: '2027-03-20', time: '5:30 p.m.' },
      { date: '2027-03-20', time: '7:30 p.m.' },
    ],
    timeLabel: '5:30 and 7:30 p.m.',
    admission: 'unknown',
    summary:
      'Pleasant View students take audiences to Agrabah, where Aladdin discovers a magic lamp.',
    href: '#pleasant-view-elementary--disneys-aladdin-jr',
  },
  {
    name: 'Madagascar \u2013 A Musical Adventure KIDS',
    school: 'eagle',
    shows: [
      { date: '2027-03-19' },
      { date: '2027-03-20' },
    ],
    admission: 'unknown',
    summary:
      'When Marty the zebra sets out to explore life beyond New York\u2019s Central Park Zoo, three friends go looking for him.',
    href: '#eagle-elementary--madagascar--a-musical-adventure-kids',
  },
  {
    name: 'Disney\u2019s Finding Nemo KIDS',
    school: 'trailside',
    shows: [
      { date: '2027-03-19' },
      { date: '2027-03-20' },
    ],
    admission: 'unknown',
    summary:
      'In Trailside\u2019s production, a young clownfish named Nemo lands in a dentist\u2019s aquarium in Sydney.',
    href: '#trailside-elementary--disneys-finding-nemo-kids',
  },
  {
    name: 'Winter Band Concert',
    school: 'zchs',
    shows: [
      { date: '2027-03-22', time: '7:00 p.m.' },
    ],
    admission: 'unknown',
    venue: PAC,
    summary:
      'The Freshman Band, Symphonic Band, and Wind Ensemble share the stage for the winter band concert.',
    href: '#winter-band-concert',
  },
  {
    name: 'Fifth Grade and Elementary Orchestra Concert',
    school: 'zwms',
    shows: [
      { date: '2027-03-23' },
    ],
    admission: 'unknown',
    summary:
      'Elementary string players join Zionsville West\u2019s fifth grade orchestra in concert.',
    href: '#fifth-grade-and-elementary-orchestra-concert',
  },
  {
    name: 'Winter Orchestra Concert',
    school: 'zchs',
    shows: [
      { date: '2027-03-24', time: '7:00 p.m.' },
    ],
    admission: 'ticketed',
    venue: PAC,
    summary:
      'High school orchestra students preview music for the Indiana State School Music Association\u2019s large group contest.',
    href: '#winter-orchestra-concert',
  },
  {
    name: 'Spring Play',
    school: 'zchs',
    shows: [
      { date: '2027-04-15', time: '7:00 p.m.' },
      { date: '2027-04-16', time: '7:00 p.m.' },
      { date: '2027-04-17', time: '2:00 p.m.' },
    ],
    timeLabel: 'Thursday and Friday 7:00 p.m. \u00b7 Saturday 2:00 p.m.',
    admission: 'unknown',
    venue: PAC,
    summary:
      'Student actors take the stage for two evening performances of the spring play and a Saturday matinee.',
    href: '#spring-play',
  },
  {
    name: 'Spring Choir Concert',
    school: 'zchs',
    shows: [
      { date: '2027-05-04', time: '7:00 p.m.' },
    ],
    admission: 'unknown',
    venue: PAC,
    summary:
      'High school singers present their spring choral program.',
    href: '#spring-choir-concert',
  },
  {
    name: 'Jazz, Jive, and Java',
    school: 'zchs',
    shows: [
      { date: '2027-05-07', time: '7:00\u20139:00 p.m.' },
    ],
    admission: 'unknown',
    summary:
      'The high school\u2019s jazz ensembles take the stage for *Jazz, Jive, and Java*, the band program\u2019s spring jazz showcase.',
    href: '#jazz-jive-and-java',
  },
  {
    name: 'Fifth Grade Band Spring Concert',
    school: 'zwms',
    shows: [
      { date: '2027-05-11', time: '6:00 p.m.' },
    ],
    admission: 'unknown',
    venue: 'Zionsville West Middle School, West Hall',
    summary:
      'Fifth graders at Zionsville West perform music from their first year in the middle school band.',
    href: '#fifth-grade-band-spring-concert',
  },
  {
    name: 'Sixth Grade Band Spring Concert',
    school: 'zwms',
    shows: [
      { date: '2027-05-11', time: '7:00 p.m.' },
    ],
    admission: 'unknown',
    venue: 'Zionsville West Middle School, West Hall',
    summary:
      'Sixth grade musicians from Zionsville West present their spring band program in West Hall.',
    href: '#sixth-grade-band-spring-concert',
  },
  {
    name: 'Seventh Grade Band Spring Concert',
    school: 'zwms',
    shows: [
      { date: '2027-05-12', time: '6:00 p.m.' },
    ],
    admission: 'unknown',
    venue: 'Zionsville West Middle School, West Hall',
    summary:
      'The Zionsville West seventh grade band performs its spring program in West Hall.',
    href: '#seventh-grade-band-spring-concert',
  },
  {
    name: 'Eighth Grade Band and Jazz Band Spring Concert',
    school: 'zwms',
    shows: [
      { date: '2027-05-12', time: '7:00 p.m.' },
    ],
    admission: 'unknown',
    venue: 'Zionsville West Middle School, West Hall',
    summary:
      'The eighth grade band and the school\u2019s jazz band share the stage at Zionsville West.',
    href: '#eighth-grade-band-and-jazz-band-spring-concert',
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
    venue: PAC,
    summary:
      'The Choralaires and Royalaires close the Zionsville show choir season with three evening performances of *Finale*.',
    href: '#show-choir-finale',
  },
  {
    name: 'May-Fest Orchestra Concert',
    school: 'zwms',
    shows: [
      { date: '2027-05-17' },
    ],
    admission: 'unknown',
    summary:
      'May-Fest features all four Zionsville West orchestras, from fifth grade through eighth grade.',
    href: '#may-fest-orchestra-concert',
  },
  {
    name: 'Spring Band Concert & Senior Recognition',
    school: 'zchs',
    shows: [
      { date: '2027-05-17', time: '7:00 p.m.' },
    ],
    admission: 'unknown',
    venue: PAC,
    summary:
      'The spring band concert honors graduating seniors.',
    href: '#spring-band-concert--senior-recognition',
  },
  {
    name: 'Seventh and Eighth Grade Spring Choir Concert',
    school: 'zwms',
    shows: [
      { date: '2027-05-18', time: '7:00 p.m.' },
    ],
    admission: 'unknown',
    venue: 'Zionsville West Middle School',
    summary:
      'The Swing Choir joins Zionsville West\u2019s seventh and eighth grade choirs for their spring concert.',
    href: '#seventh-and-eighth-grade-spring-choir-concert',
  },
  {
    name: 'Spring Orchestra Concert & Senior Recognition',
    school: 'zchs',
    shows: [
      { date: '2027-05-18', time: '7:00 p.m.' },
    ],
    admission: 'ticketed',
    venue: PAC,
    summary:
      'Students from all four high school orchestras \u2014 Concert, Sinfonia, Philharmonic, and Chamber \u2014 perform in the spring concert.',
    href: '#spring-orchestra-concert--senior-recognition',
  },
  {
    name: 'Fifth Grade Spring Choir Concert',
    school: 'zwms',
    shows: [
      { date: '2027-05-19', time: '6:45 p.m.' },
    ],
    admission: 'unknown',
    venue: 'Zionsville West Middle School',
    summary:
      'Zionsville West\u2019s fifth grade singers present their spring choir program.',
    href: '#fifth-grade-spring-choir-concert',
  },
  {
    name: 'Sixth Grade Spring Choir Concert',
    school: 'zwms',
    shows: [
      { date: '2027-05-19', time: '7:45 p.m.' },
    ],
    admission: 'unknown',
    venue: 'Zionsville West Middle School',
    summary:
      'The sixth grade choir presents its spring concert at Zionsville West.',
    href: '#sixth-grade-spring-choir-concert',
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
 *  when every upcoming show shares it; "Time TBD" when no time is published. */
export function formatTimes(p: Performance): string {
  if (p.timeLabel) return p.timeLabel
  const dates = new Set(upcomingDates(p))
  const times = [...new Set(p.shows.filter((s) => dates.has(s.date)).map((s) => s.time ?? 'Time TBD'))]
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
