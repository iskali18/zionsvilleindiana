// Santa's Fire Truck Ride (Zionsville Fire Department "Area Familiarization
// with Santa"). One entry per route: the date, the route's start time, and
// the neighborhoods and streets on it, in the order the department lists them.
// SantaFireTruckSchedule reads this list for the schedule, the A–Z list and
// the neighborhood search. Update it each year from the department's schedule.

export interface FireTruckRoute {
  /** YYYY-MM-DD */
  date: string
  /** Route start time, e.g. "6:30 p.m." */
  time: string
  areas: string[]
}

export const SANTA_FIRE_TRUCK_ROUTES: FireTruckRoute[] = [
  { date: '2026-12-10', time: '6:30 p.m.', areas: ['Holliday Farms'] },
  {
    date: '2026-12-11',
    time: '6:30 p.m.',
    areas: [
      'Taylor Avenue',
      'Pine Ridge',
      'Timberwolf',
      'Mallard Point',
      'Saddlebrook Farms',
      'Pleasantview Lane',
      'Woods at Huddersfield',
      'St. Claire Estates',
      'Countrywood',
      'Fox Run',
    ],
  },
  {
    date: '2026-12-12',
    time: '6:30 p.m.',
    areas: ['Willow Glen', 'Brookhaven', 'Fieldstone', 'Willows (West)'],
  },
  {
    date: '2026-12-13',
    time: '6:30 p.m.',
    areas: ['Willow Springs Drive', 'Brittany Chase', 'Austin Oaks Court', 'Austin Oaks'],
  },
  {
    date: '2026-12-14',
    time: '6:30 p.m.',
    areas: [
      'Hunter Glen Townhomes at Somers Lane',
      'Chelsea Park',
      'Grand Victorian',
      'The Sanctuary',
      'Zion Hills',
      'Ansley Park',
      'Oxford Woods',
      'Valley Meadow Drive',
      'Clarkston',
      'Coventry Ridge',
      'Colonial Heights',
      'Northview',
      'Ravinia',
      'Hidden Pines',
      'Bridlewood',
      'Towns at Appaloosa',
    ],
  },
  {
    date: '2026-12-15',
    time: '6:30 p.m.',
    areas: ['Blackstone', 'Stonegate', 'Pemberton', 'Hampshire'],
  },
  {
    date: '2026-12-16',
    time: '6:30 p.m.',
    areas: [
      'Eaglewood Drive',
      'Shannon Springs Enclave',
      'Enclave',
      'Cooper Heights',
      'Lexington Hall',
      'Cheval de Selle',
      'Hunt Country Preserve (Hunt Country Lane)',
      'Old Hunt Club Road',
    ],
  },
  { date: '2026-12-17', time: '6:30 p.m.', areas: ['Royal Run'] },
  {
    date: '2026-12-18',
    time: '6:30 p.m.',
    areas: ['E 600 S to S 950 E', 'Sycamore Bend', 'Ashburn', 'Cobblestone Lakes'],
  },
  {
    date: '2026-12-19',
    time: '6:30 p.m.',
    areas: [
      'Spring Knoll',
      'Preserve at Spring Knoll',
      'Rock Bridge',
      'Horseshoe Drive (Allen Acres)',
      'Devonshire',
    ],
  },
  {
    date: '2026-12-20',
    time: '6:30 p.m.',
    areas: [
      'Zionsville Meadows',
      'Sugarbush Hill',
      'Clifden Pond',
      'Oldfields',
      'Irishman’s Run',
      'Roundstone',
      'Fox Hollow',
      'Huntington Woods',
      'Woods at Irishman’s Run',
      'Soaring Hawk Circle',
      'Pineview Drive (Pineview Estates)',
    ],
  },
  {
    date: '2026-12-21',
    time: '6:30 p.m.',
    areas: [
      'The Rail at 1380',
      'Village Walk',
      'Deer Ridge',
      'Courtyards of Zionsville',
      'Lakeview Drive',
      'Courtyards of Russell Oaks',
      'Russell Lake',
      'Spring Hills Drive',
      'Thornhill',
      'Irongate',
      'Olde Dominion Hunt Club Village (Trotwood Lane)',
      'Hunters Pointe Apartment Homes',
    ],
  },
  { date: '2026-12-21', time: '7:15 p.m.', areas: ['Perry Township – Saratoga Routes'] },
  {
    date: '2026-12-22',
    time: '6:30 p.m.',
    areas: [
      'Inglenook',
      'Vonterra',
      'Hoosier Village',
      'The Oaks',
      'Reserve at Williams Glen',
      'The Domain at Bennett Farms',
      'Aria of Zionsville',
      'Timber Ridge',
      'SYLO at The Farm',
      'Raintree Place',
      'Mayfield Lane',
    ],
  },
  {
    date: '2026-12-23',
    time: '6:30 p.m.',
    areas: [
      'Benderfield Drive',
      'Bloor Woods Court',
      'Terrace Drive',
      'Williamsburg Court',
      'Bennington Drive',
      'Blackstone Place',
      'Pine Meadow Drive',
      'Colony Court',
      'Colony Woods',
      'Camden Drive',
      'Scranton Court',
      'Colony Way',
      'Mulberry Place',
      'Buttondown Farms',
      'Oak Ridge',
      'Smith Meadows',
      'Cedar Bend',
      'Pleasant View Way (Equestrian Way)',
    ],
  },
  { date: '2026-12-24', time: '6:30 p.m.', areas: ['Zionsville Village'] },
]

/** Other names a neighborhood goes by, from the Town of Zionsville's
 *  subdivision list (Zionsville/Eagle/Union) and the Boone County
 *  subdivision data. The schedule shows the fire department's name; the
 *  search also matches these. */
export const SEARCH_ALIASES: Record<string, string[]> = {
  'Mallard Point': ['Mallard Pond'],
  'St. Claire Estates': ['St Clair Estates'],
  'Willows (West)': ['The Willows'],
  'Hunter Glen Townhomes at Somers Lane': ['Hunter’s Glen'],
  'Blackstone': ['Blackstone East'],
  'Eaglewood Drive': ['Eaglewood Estates'],
  'Shannon Springs Enclave': ['Shannon Springs'],
  'Enclave': ['The Enclave'],
  'Cheval de Selle': ['Cheval De Salle'],
  'Horseshoe Drive (Allen Acres)': ['Allens Acres'],
  'Roundstone': ['Round Stone'],
  'Woods at Irishman’s Run': ['Woodlands at Irishman’s Run'],
  'Soaring Hawk Circle': ['Harbinger Woods', 'Harbridge Woods'],
  'Hunters Pointe Apartment Homes': ['Hunter’s Point', 'Hunters Point Apartments'],
  'Hoosier Village': ['Hoosier Village Retirement Center'],
  'Reserve at Williams Glen': ['The Reserve at William’s Glen'],
  'The Domain at Bennett Farms': ['Bennett Farms'],
  'Timber Ridge': ['Timberidge'],
  'SYLO at The Farm': ['The Farm'],
  'Mayfield Lane': ['Long Brook'],
  'Colony Court': ['Colony Square'],
  'Colony Way': ['Colony Square'],
  'Pleasant View Way (Equestrian Way)': ['Pleasant View Estates'],
  'The Rail at 1380': ['Quail Run Apartments'],
  'Towns at Appaloosa': ['Appaloosa Crossing'],
  'The Oaks': ['The Oaks at Hoosier Village'],
  'Taylor Avenue': ['Taylor Road'],
  'Grand Victorian': ['Grand Victorian of Zionsville'],
  'Aria of Zionsville': ['Aria Apartments of Zionsville'],
  'Scranton Court': ['Scranton Drive'],
}

/** Map: which shape in public/data/santa-neighborhoods.geojson (its `id`)
 *  each schedule name uses. Shapes come from Boone County's subdivision data,
 *  with a neighborhood's sections joined into one shape. Names that share a
 *  shape (Clarkston and Valley Meadow Drive) point to the same id. Names not
 *  listed here have no county shape and use MAP_POINTS instead. */
export const MAP_SHAPES: Record<string, string> = {
  'Holliday Farms': 'holliday-farms',
  'Timberwolf': 'timberwolf',
  'Mallard Point': 'mallard-point',
  'Saddlebrook Farms': 'saddlebrook-farms',
  'Pleasantview Lane': 'pleasantview-lane',
  'Woods at Huddersfield': 'woods-at-huddersfield',
  'St. Claire Estates': 'st-claire-estates',
  'Countrywood': 'countrywood',
  'Fox Run': 'fox-run',
  'Willow Glen': 'willow-glen',
  'Brookhaven': 'brookhaven',
  'Fieldstone': 'fieldstone',
  'Willows (West)': 'willows-west',
  'Brittany Chase': 'brittany-chase',
  'Austin Oaks Court': 'austin-oaks',
  'Austin Oaks': 'austin-oaks',
  'Hunter Glen Townhomes at Somers Lane': 'hunter-glen',
  'Chelsea Park': 'chelsea-park',
  'The Sanctuary': 'the-sanctuary',
  'Zion Hills': 'zion-hills',
  'Ansley Park': 'ansley-park',
  'Oxford Woods': 'oxford-woods',
  'Valley Meadow Drive': 'clarkston',
  'Clarkston': 'clarkston',
  'Coventry Ridge': 'coventry-ridge',
  'Colonial Heights': 'colonial-heights',
  'Northview': 'northview',
  'Ravinia': 'ravinia',
  'Hidden Pines': 'hidden-pines',
  'Bridlewood': 'bridlewood',
  'Towns at Appaloosa': 'towns-at-appaloosa',
  'Blackstone': 'blackstone',
  'Stonegate': 'stonegate',
  'Pemberton': 'pemberton',
  'Hampshire': 'hampshire',
  'Eaglewood Drive': 'eaglewood', // county name: Eagle Woods Estates
  'Shannon Springs Enclave': 'shannon-springs',
  'Enclave': 'enclave',
  'Cooper Heights': 'cooper-heights',
  'Lexington Hall': 'lexington-hall',
  'Cheval de Selle': 'cheval-de-selle',
  'Hunt Country Preserve (Hunt Country Lane)': 'hunt-country-preserve',
  'Old Hunt Club Road': 'old-hunt-club-road',
  'Royal Run': 'royal-run',
  'Sycamore Bend': 'sycamore-bend',
  'Ashburn': 'ashburn',
  'Cobblestone Lakes': 'cobblestone-lakes',
  'Spring Knoll': 'spring-knoll',
  'Preserve at Spring Knoll': 'preserve-at-spring-knoll',
  'Rock Bridge': 'rock-bridge',
  'Horseshoe Drive (Allen Acres)': 'allen-acres',
  'Devonshire': 'devonshire',
  'Sugarbush Hill': 'sugarbush-hill',
  'Clifden Pond': 'clifden-pond',
  'Oldfields': 'oldfields',
  'Irishman’s Run': 'irishmans-run',
  'Roundstone': 'roundstone',
  'Fox Hollow': 'fox-hollow',
  'Huntington Woods': 'huntington-woods',
  'Woods at Irishman’s Run': 'woods-at-irishmans-run',
  'Soaring Hawk Circle': 'soaring-hawk',
  'Pineview Drive (Pineview Estates)': 'pineview-estates',
  'Village Walk': 'village-walk',
  'Deer Ridge': 'deer-ridge',
  'Courtyards of Zionsville': 'courtyards-of-zionsville',
  'Lakeview Drive': 'lakeview',
  'Courtyards of Russell Oaks': 'courtyards-of-russell-oaks',
  'Russell Lake': 'russell-lake',
  'Spring Hills Drive': 'spring-hills',
  'Thornhill': 'thornhill',
  'Irongate': 'irongate',
  'Olde Dominion Hunt Club Village (Trotwood Lane)': 'olde-dominion',
  'Perry Township – Saratoga Routes': 'saratoga',
  'Inglenook': 'inglenook',
  'Vonterra': 'vonterra',
  'Timber Ridge': 'timber-ridge',
  'SYLO at The Farm': 'sylo-at-the-farm',
  'Raintree Place': 'raintree-place',
  'Mayfield Lane': 'mayfield-lane',
  'Benderfield Drive': 'benderfield',
  'Bloor Woods Court': 'bloor-woods',
  'Pine Meadow Drive': 'pine-meadows',
  'Colony Court': 'colony-square',
  'Colony Way': 'colony-square',
  'Colony Woods': 'colony-woods',
  'Mulberry Place': 'mulberry-place',
  'Buttondown Farms': 'buttondown-farms',
  'Oak Ridge': 'oak-ridge',
  'Smith Meadows': 'smith-meadows',
  'Cedar Bend': 'cedar-bend',
  'Pleasant View Way (Equestrian Way)': 'pleasant-view-estates',
}

/** Map pins for places without a county shape: [latitude, longitude].
 *  Filled in from the Google My Maps pins. */
export const MAP_POINTS: Record<string, [number, number]> = {
  'Taylor Avenue': [40.03789, -86.27005], // My Maps pin: Taylor Avenue (Taylor Road)
  'Pine Ridge': [40.04630, -86.28556], // My Maps pin: Pine Ridge
  'Willow Springs Drive': [39.99013, -86.24581], // My Maps pin: Willow Springs Drive
  'Grand Victorian': [39.95989, -86.24524], // My Maps pin: Grand Victorian of Zionsville
  'E 600 S to S 950 E': [39.95813, -86.29327], // pin moved to 600 E (Cy, Nov 30)
  'Zionsville Meadows': [39.94445, -86.27717], // My Maps pin: Zionsville Meadows
  'The Rail at 1380': [39.95328, -86.27781], // My Maps pin: The Rail at 1380 Apartments
  'Hunters Pointe Apartment Homes': [39.94857, -86.28078], // My Maps pin: Hunters Point Apartments
  'Hoosier Village': [39.93193, -86.25042], // My Maps pin: Hoosier Village Assisted Living
  'The Oaks': [39.92985, -86.25454], // My Maps pin: The Oaks at Hoosier Village
  'The Domain at Bennett Farms': [39.94708, -86.24231], // My Maps pin: The Domain at Bennett Farms - Zionsville
  'Aria of Zionsville': [39.94533, -86.24153], // My Maps pin: Aria Apartments of Zionsville
  'Terrace Drive': [39.95898, -86.26731], // My Maps pin: Terrace Drive
  'Williamsburg Court': [39.96339, -86.27062], // My Maps pin: Williamsburg Court
  'Bennington Drive': [39.96433, -86.27288], // My Maps pin: Bennington Drive
  'Blackstone Place': [39.96419, -86.27689], // My Maps pin: Blackstone Place
  'Camden Drive': [39.96747, -86.28066], // My Maps pin: Camden Drive
  'Scranton Court': [39.96529, -86.27969], // My Maps pin: Scranton Court
  'Zionsville Village': [39.94993, -86.26144], // My Maps pin: Zionsville Village
  'Reserve at Williams Glen': [39.94651, -86.24751], // My Maps pin: Reserve at Williams Glen
}

/** Today's date in Indiana as YYYY-MM-DD. A route counts as visited from the
 *  day after its date. */
export function indianaTodayIso(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Indiana/Indianapolis',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const MONTHS_SHORT = [
  'Jan.', 'Feb.', 'March', 'April', 'May', 'June',
  'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.',
]

function parts(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  return { m: m - 1, d, weekday }
}

/** "Thursday, December 10" */
export function longDate(iso: string): string {
  const { m, d, weekday } = parts(iso)
  return `${WEEKDAYS[weekday]}, ${MONTHS[m]} ${d}`
}

/** "Thu, Dec. 10" */
export function shortDate(iso: string): string {
  const { m, d, weekday } = parts(iso)
  return `${WEEKDAYS[weekday].slice(0, 3)}, ${MONTHS_SHORT[m]} ${d}`
}

/** Lowercase, apostrophes dropped, everything else that isn't a letter or
 *  digit turned into a space — so "irishmans" finds "Irishman’s Run". */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’‘`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}
