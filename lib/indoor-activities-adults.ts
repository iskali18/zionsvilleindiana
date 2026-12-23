/** Indoor activities for the at-a-glance table on
 *  /articles/indoor-things-to-do-adults.
 *
 *  Single source of truth for the table and the article's ItemList schema. The
 *  article body carries the full write-up for each entry; `anchor` links the
 *  two, so it must match the heading id in the markdown.
 */

/** "How to take part" chips, shown on the first row above the table. */
export const MODES = ['Drop-In', 'Classes'] as const

/** Activity and venue-type chips, shown on the second row in A to Z order. */
export const CATEGORIES = [
  'Animals',
  'Arts & Crafts',
  'Concerts & Shows',
  'Cooking',
  'Dance',
  'Food & Drink',
  'Games & Arcades',
  'Libraries',
  'Martial Arts',
  'Movies',
  'Museums',
  'Music Lessons',
  'Shopping & Browsing',
  'Sports & Fitness',
  'Volunteering',
] as const

/** Every chip, in display order. */
export const FILTERS = [...MODES, ...CATEGORIES] as const

export type Filter = (typeof FILTERS)[number]

export interface IndoorActivity {
  /** Label shown in the table. Can be shorter than the section heading. */
  name: string
  /** Heading id in the article. Must match, or the jump link goes nowhere. */
  anchor: string
  /** Town as written for a reader. Two-location entries name both. */
  where: string
  /** One line on what you do there. */
  what: string
  /** Categories this entry belongs to. Every entry has Drop-In or Classes. */
  types: Filter[]
  /** True when the place has free activities. */
  free: boolean
  /** Editorial rank, lower first. Numbered in tens so a new entry can slot
   *  between two without renumbering the rest. Matches the article order. */
  featured: number
}

export const INDOOR_ACTIVITIES: IndoorActivity[] = [
  // ─── Games, arcades & social activities ──────────────────────────────────────────
  {
    name: 'Pins Mechanical Co.',
    anchor: 'pins-mechanical-co',
    where: 'Indianapolis',
    what: 'Duckpin bowling and social games in the Bottleworks District, with select games available for free',
    types: ['Drop-In', 'Games & Arcades'],
    free: true,
    featured: 10,
  },
  {
    name: 'Meet at Mahj',
    anchor: 'meet-at-mahj',
    where: 'Zionsville',
    what: 'Learn American mahjong or join other players for social games and leagues',
    types: ['Drop-In', 'Classes', 'Games & Arcades'],
    free: false,
    featured: 50,
  },
  {
    name: 'X-Golf Carmel',
    anchor: 'x-golf-carmel',
    where: 'Carmel',
    what: 'Play virtual golf courses using advanced indoor simulators',
    types: ['Drop-In', 'Classes', 'Sports & Fitness'],
    free: false,
    featured: 20,
  },
  {
    name: 'Activate Games',
    anchor: 'activate-games',
    where: 'Fishers',
    what: 'Test your agility and problem-solving skills in interactive game rooms',
    types: ['Drop-In', 'Games & Arcades'],
    free: false,
    featured: 30,
  },
  {
    name: 'The Escape Room USA',
    anchor: 'the-escape-room-usa',
    where: 'Westfield',
    what: 'Solve puzzles and uncover clues in private, themed adventures',
    types: ['Drop-In', 'Games & Arcades'],
    free: false,
    featured: 40,
  },
  {
    name: 'Tappers Arcade Bar',
    anchor: 'tappers-arcade-bar',
    where: 'Indianapolis',
    what: 'Revisit classic arcade favorites and play 25 pinball machines',
    types: ['Drop-In', 'Games & Arcades'],
    free: false,
    featured: 80,
  },
  {
    name: '16-Bit Bar+Arcade',
    anchor: '16-bit-bar-arcade',
    where: 'Indianapolis',
    what: 'Play vintage arcade games while sipping retro-themed cocktails',
    types: ['Drop-In', 'Games & Arcades'],
    free: false,
    featured: 90,
  },
  {
    name: 'Valkyrie\u2019s Vault',
    anchor: 'valkyries-vault',
    where: 'Brownsburg',
    what: 'Board games, card games & role-playing games',
    types: ['Drop-In', 'Games & Arcades'],
    free: false,
    featured: 60,
  },
  {
    name: 'Play Test Lounge',
    anchor: 'play-test-lounge',
    where: 'Carmel',
    what: 'Meet fellow trading card enthusiasts at organized gaming events',
    types: ['Drop-In', 'Games & Arcades'],
    free: false,
    featured: 70,
  },
  // ─── Concerts & live performances ────────────────────────────────────────────────
  {
    name: 'Candlelight Concerts',
    anchor: 'candlelight-concerts',
    where: 'Indianapolis',
    what: 'Live instrumental music surrounded by hundreds of glowing candles',
    types: ['Drop-In', 'Concerts & Shows'],
    free: false,
    featured: 100,
  },
  {
    name: 'Indianapolis Symphony Orchestra',
    anchor: 'indianapolis-symphony-orchestra--hilbert-circle-theatre',
    where: 'Indianapolis',
    what: 'Orchestral performances ranging from classical masterpieces to popular film scores',
    types: ['Drop-In', 'Concerts & Shows'],
    free: false,
    featured: 130,
  },
  {
    name: 'Allied Solutions Center for the Performing Arts',
    anchor: 'allied-solutions-center-for-the-performing-arts',
    where: 'Carmel',
    what: 'A diverse selection of live performances across three venues',
    types: ['Drop-In', 'Concerts & Shows'],
    free: false,
    featured: 110,
  },
  {
    name: 'The Cabaret',
    anchor: 'the-cabaret',
    where: 'Indianapolis',
    what: 'An intimate setting for Broadway vocalists and jazz performers with tableside dining',
    types: ['Drop-In', 'Concerts & Shows'],
    free: false,
    featured: 120,
  },
  // ─── Food & drink ────────────────────────────────────────────────────────────────
  {
    name: 'The Garage Food Hall',
    anchor: 'the-garage-food-hall',
    where: 'Indianapolis',
    what: 'Choose from a variety of local and international cuisines inside the former Coca-Cola bottling plant',
    types: ['Drop-In', 'Food & Drink'],
    free: false,
    featured: 150,
  },
  {
    name: 'Sun King Brewery',
    anchor: 'sun-king-brewery--downtown-indianapolis',
    where: 'Indianapolis',
    what: 'Tour a working brewery and sample locally crafted beers',
    types: ['Drop-In', 'Food & Drink'],
    free: false,
    featured: 140,
  },
  {
    name: 'Urban Vines Winery & Brewery',
    anchor: 'urban-vines-winery--brewery',
    where: 'Westfield',
    what: 'Sample wines during a guided tasting led by a wine specialist',
    types: ['Drop-In', 'Food & Drink'],
    free: false,
    featured: 160,
  },
  {
    name: 'Twigs & Tea',
    anchor: 'twigs--tea',
    where: 'Fishers',
    what: 'Traditional afternoon tea with an adjoining boutique',
    types: ['Drop-In', 'Food & Drink', 'Shopping & Browsing'],
    free: false,
    featured: 170,
  },
  // ─── Antique, retro & specialty shops ────────────────────────────────────────────
  {
    name: 'Midland Arts & Antiques Market',
    anchor: 'midland-arts--antiques-market',
    where: 'Indianapolis',
    what: 'A warehouse-style market featuring antiques and artwork from dealers across the Midwest',
    types: ['Drop-In', 'Shopping & Browsing'],
    free: false,
    featured: 190,
  },
  {
    name: 'Gilley\u2019s Antique & Decorator Mall',
    anchor: 'gilleys-antique--decorator-mall',
    where: 'Plainfield',
    what: 'Discover vintage furnishings and architectural salvage for creative home projects',
    types: ['Drop-In', 'Shopping & Browsing'],
    free: false,
    featured: 200,
  },
  {
    name: 'Square Cat Vinyl',
    anchor: 'square-cat-vinyl',
    where: 'Indianapolis',
    what: 'Browse vinyl records, visit the coffee bar or attend live music performances',
    types: ['Drop-In', 'Shopping & Browsing', 'Concerts & Shows'],
    free: false,
    featured: 210,
  },
  {
    name: 'Indy CD & Vinyl',
    anchor: 'indy-cd--vinyl',
    where: 'Indianapolis',
    what: 'Shop for new and used vinyl records or catch a live performance at the adjoining concert venue, The 808',
    types: ['Drop-In', 'Shopping & Browsing', 'Concerts & Shows'],
    free: false,
    featured: 220,
  },
  {
    name: 'Comic Carnival',
    anchor: 'comic-carnival',
    where: 'Indianapolis',
    what: 'Browse nearly half a million comic book back issues alongside new releases',
    types: ['Drop-In', 'Shopping & Browsing'],
    free: false,
    featured: 230,
  },
  // ─── Sports & indoor recreation ──────────────────────────────────────────────────
  {
    name: 'Hoosier Heights',
    anchor: 'hoosier-heights',
    where: 'Carmel',
    what: 'Explore indoor climbing walls and bouldering challenges at various skill levels',
    types: ['Drop-In', 'Classes', 'Sports & Fitness'],
    free: false,
    featured: 260,
  },
  {
    name: 'Indy Badminton Club',
    anchor: 'indy-badminton-club',
    where: 'Carmel',
    what: 'Reserve a court or meet other badminton players during open play',
    types: ['Drop-In', 'Classes', 'Sports & Fitness'],
    free: false,
    featured: 240,
  },
  {
    name: '3rd Shot Pickleball',
    anchor: '3rd-shot-pickleball',
    where: 'Indianapolis',
    what: 'Play recreationally or competitively on 15 climate-controlled indoor courts',
    types: ['Drop-In', 'Classes', 'Sports & Fitness'],
    free: false,
    featured: 250,
  },
  {
    name: 'Zionsville Aquatics Center',
    anchor: 'zionsville-aquatics-center',
    where: 'Zionsville',
    what: 'Swim laps, take adult swimming lessons, attend water fitness classes or join coached swim workouts',
    types: ['Drop-In', 'Classes', 'Sports & Fitness'],
    free: false,
    featured: 270,
  },
  {
    name: 'ZfitClub',
    anchor: 'zfitclub',
    where: 'Zionsville',
    what: 'Social group fitness classes particularly geared toward women ages 40 and older',
    types: ['Classes', 'Sports & Fitness'],
    free: false,
    featured: 280,
  },
  {
    name: 'Pearson Automotive Tennis Club',
    anchor: 'pearson-automotive-tennis-club',
    where: 'Zionsville',
    what: 'Eight indoor tennis courts with an extensive adult tennis program',
    types: ['Classes', 'Sports & Fitness'],
    free: false,
    featured: 290,
  },
  // ─── Arts, crafts & creative activities ──────────────────────────────────────────
  {
    name: 'The Aroma Labs',
    anchor: 'the-aroma-labs',
    where: 'Indianapolis',
    what: 'Design a signature fragrance from a selection of 40 fragrance oils',
    types: ['Drop-In', 'Arts & Crafts'],
    free: false,
    featured: 300,
  },
  {
    name: 'Penn & Beech Candle Co.',
    anchor: 'penn--beech-candle-co',
    where: 'Carmel',
    what: 'Blend your favorite scents and pour a custom candle',
    types: ['Drop-In', 'Arts & Crafts'],
    free: false,
    featured: 310,
  },
  {
    name: 'The Wandering Peacock',
    anchor: 'the-wandering-peacock',
    where: 'Westfield',
    what: 'Create pottery by hand or learn to work with a pottery wheel',
    types: ['Classes', 'Arts & Crafts'],
    free: false,
    featured: 320,
  },
  {
    name: 'Glass Arts Indiana',
    anchor: 'glass-arts-indiana',
    where: 'Indianapolis',
    what: 'Shape molten glass into decorative objects during hands-on workshops',
    types: ['Classes', 'Arts & Crafts'],
    free: false,
    featured: 330,
  },
  {
    name: 'SullivanMunce Cultural Center',
    anchor: 'sullivanmunce-cultural-center',
    where: 'Zionsville',
    what: 'Develop pottery and other artistic skills through instructor-led adult classes',
    types: ['Classes', 'Arts & Crafts'],
    free: false,
    featured: 340,
  },
  // ─── Dance & aerial arts ─────────────────────────────────────────────────────────
  {
    name: 'Aurelia Dance Studio',
    anchor: 'aurelia-dance-studio',
    where: 'Westfield',
    what: 'Learn ballroom or Latin dancing and meet other dancers at social dance parties',
    types: ['Drop-In', 'Classes', 'Dance'],
    free: false,
    featured: 350,
  },
  {
    name: 'Fountain Square Theatre',
    anchor: 'fountain-square-theatre',
    where: 'Indianapolis',
    what: 'A beginner swing dance lesson followed by an evening of dancing to live music',
    types: ['Drop-In', 'Dance', 'Concerts & Shows'],
    free: false,
    featured: 360,
  },
  {
    name: 'Cirque Indy',
    anchor: 'cirque-indy',
    where: 'Indianapolis',
    what: 'Build strength and flexibility while learning aerial silks, trapeze or aerial hoop',
    types: ['Classes', 'Dance'],
    free: false,
    featured: 370,
  },
  // ─── Museums & cinema ──────────────────────────────────────────────
  {
    name: 'Newfields \u2014 Indianapolis Museum of Art',
    anchor: 'newfields--indianapolis-museum-of-art',
    where: 'Indianapolis',
    what: 'Explore fine art and rotating exhibitions, with pay-what-you-wish admission on first Thursdays',
    types: ['Drop-In', 'Museums'],
    free: true,
    featured: 380,
  },
  {
    name: 'Museum of Miniature Houses',
    anchor: 'museum-of-miniature-houses',
    where: 'Carmel',
    what: 'Discover the intricate craftsmanship behind miniature houses and period interiors',
    types: ['Drop-In', 'Museums'],
    free: false,
    featured: 390,
  },
  {
    name: 'Indianapolis Motor Speedway Museum',
    anchor: 'indianapolis-motor-speedway-museum',
    where: 'Speedway',
    what: 'Explore racing history, test your skills on simulators and attempt a pit stop challenge',
    types: ['Drop-In', 'Museums'],
    free: false,
    featured: 410,
  },
  // ─── Cooking classes ─────────────────────────────────────────────────────────────
  {
    name: 'Angelo\u2019s Italian Market',
    anchor: 'angelos-italian-market',
    where: 'Zionsville',
    what: 'Learn to make fresh Italian pasta from scratch in hands-on cooking classes',
    types: ['Classes', 'Cooking'],
    free: false,
    featured: 180,
  },
  // ─── Martial arts & self-defense ─────────────────────────────────────────────────
  {
    name: 'House of Martial Arts',
    anchor: 'house-of-martial-arts',
    where: 'Carmel',
    what: 'Train in Hawaiian Kenpo karate, Brazilian jiu-jitsu, MMA or fitness kickboxing',
    types: ['Classes', 'Martial Arts'],
    free: false,
    featured: 430,
  },
  {
    name: 'Top Level Academy',
    anchor: 'top-level-academy',
    where: 'Indianapolis',
    what: 'Learn Muay Thai or classical boxing through recreational and advanced training',
    types: ['Classes', 'Martial Arts'],
    free: false,
    featured: 420,
  },
  {
    name: 'Bushido Jiu-Jitsu',
    anchor: 'bushido-jiu-jitsu',
    where: 'Zionsville',
    what: 'Brazilian jiu-jitsu and grappling instruction with dedicated fundamentals and women\u2019s classes',
    types: ['Classes', 'Martial Arts'],
    free: false,
    featured: 440,
  },
  {
    name: 'Master Yoo\u2019s Tae Kwon Do',
    anchor: 'master-yoos-tae-kwon-do',
    where: 'Carmel',
    what: 'Develop self-defense skills and physical fitness through traditional Korean martial arts',
    types: ['Classes', 'Martial Arts'],
    free: false,
    featured: 450,
  },
  // ─── Music lessons ───────────────────────────────────────────────────────────────
  {
    name: 'School of Rock',
    anchor: 'school-of-rock',
    where: 'Zionsville',
    what: 'Take private music lessons, rehearse with fellow musicians and perform live at a local music venue',
    types: ['Classes', 'Music Lessons'],
    free: false,
    featured: 460,
  },
  {
    name: 'Musicologie',
    anchor: 'musicologie',
    where: 'Carmel',
    what: 'Learn an instrument or develop vocal skills, with opportunities to perform at open mic events',
    types: ['Classes', 'Music Lessons'],
    free: false,
    featured: 470,
  },
  // ─── Movies ──────────────────────────────────────────────────────────────────────
  {
    name: 'IMAX Theater at the Indiana State Museum',
    anchor: 'imax-theater-at-the-indiana-state-museum',
    where: 'Indianapolis',
    what: 'Watch Hollywood releases and documentaries on Indiana\u2019s largest movie screen',
    types: ['Drop-In', 'Movies'],
    free: false,
    featured: 400,
  },
  // ─── Libraries & makerspaces ─────────────────────────────────────────────────
  {
    name: 'Indianapolis Central Library',
    anchor: 'indianapolis-central-library',
    where: 'Indianapolis',
    what: 'Explore historic architecture and cultural collections or attend free concerts and film screenings',
    types: ['Drop-In', 'Classes', 'Libraries'],
    free: true,
    featured: 510,
  },
  {
    name: 'Hussey-Mayfield Memorial Public Library',
    anchor: 'hussey-mayfield-memorial-public-library',
    where: 'Zionsville \u00b7 Whitestown',
    what: 'Attend free adult programs and social gatherings or create projects in the MakerStudio',
    types: ['Drop-In', 'Classes', 'Libraries', 'Arts & Crafts'],
    free: true,
    featured: 520,
  },
  {
    name: 'Carmel Clay Public Library',
    anchor: 'carmel-clay-public-library',
    where: 'Carmel',
    what: 'Attend free literary programs, join crafting groups or create projects in the Digital Media Lab',
    types: ['Drop-In', 'Classes', 'Libraries', 'Arts & Crafts'],
    free: true,
    featured: 530,
  },
  {
    name: 'Ignite Studio at Hamilton East Public Library',
    anchor: 'ignite-studio-at-hamilton-east-public-library',
    where: 'Fishers',
    what: 'Create art with free project kits, attend workshops or use specialized creative equipment',
    types: ['Drop-In', 'Classes', 'Libraries', 'Arts & Crafts'],
    free: true,
    featured: 540,
  },
  // ─── Animals & volunteering ───────────────────────────────────────────────────────────
  {
    name: 'Smitten Kitten Cat Caf\u00e9',
    anchor: 'smitten-kitten-cat-cafe',
    where: 'Fishers',
    what: 'Spend time with adoptable cats in a dedicated cat lounge adjoining a coffee shop',
    types: ['Drop-In', 'Animals'],
    free: false,
    featured: 480,
  },
  {
    name: 'Paws & Think',
    anchor: 'paws--think',
    where: 'Indianapolis',
    what: 'Assist with therapy dog training \u2014 no dog ownership or previous training experience required',
    types: ['Animals', 'Volunteering'],
    free: false,
    featured: 490,
  },
  {
    name: 'Humane Society for Boone County',
    anchor: 'humane-society-for-boone-county',
    where: 'Whitestown',
    what: 'Spend time with adoptable cats, helping with their daily care and socialization',
    types: ['Animals', 'Volunteering'],
    free: true,
    featured: 500,
  },
]

/** Entries matching the selected chips. Two rows:
 *  - First row: Drop-In and Classes shorten the list to that kind (both
 *    together show both), and the free toggle shortens it to places with free
 *    activities.
 *  - "Activities" row: categories are OR. Dance + Museums shows both.
 *  The rows narrow each other: Classes + Arts & Crafts shows only arts and
 *  crafts places with classes.
 *  Nothing selected in a row means that row doesn't filter. */
export function filterActivities(
  list: IndoorActivity[],
  active: Filter[],
  freeOnly: boolean
): IndoorActivity[] {
  const modes = active.filter((f) => (MODES as readonly string[]).includes(f))
  const cats = active.filter((f) => (CATEGORIES as readonly string[]).includes(f))
  return list.filter(
    (a) =>
      (modes.length === 0 || modes.some((m) => a.types.includes(m))) &&
      (!freeOnly || a.free) &&
      (cats.length === 0 || cats.some((c) => a.types.includes(c)))
  )
}

/** Columns the table can sort by, and which way. */
export type SortKey = 'name' | 'where'
export type SortDir = 'asc' | 'desc'

/** Sorted copy on the chosen column, A to Z ('asc') or Z to A ('desc'), with
 *  numbers read as numbers. Ties fall back to the name, A to Z. With no column
 *  chosen (null), the list follows `featured`, which matches the article order. */
export function sortActivities(key: SortKey | null, dir: SortDir = 'asc'): IndoorActivity[] {
  if (key === null) {
    return [...INDOOR_ACTIVITIES].sort((a, b) => a.featured - b.featured)
  }
  const compare = (x: string, y: string) =>
    x.localeCompare(y, 'en', { numeric: true, sensitivity: 'base' })
  const sign = dir === 'asc' ? 1 : -1
  return [...INDOOR_ACTIVITIES].sort(
    (a, b) => sign * compare(a[key], b[key]) || compare(a.name, b.name)
  )
}
