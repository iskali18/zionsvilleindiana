/** "Ended" markers for sections of articles and event round-ups.
 *
 *  Put a tag on its own line, right under a section's heading, with a blank
 *  line above and below it:
 *
 *    <!-- ends: 2026-12-13 -->
 *    <!-- ends: 2026-12-13 | Breakfast with Santa ended on Saturday, December 12. -->
 *
 *  Readers never see the tag. Once the date has passed (Indianapolis time), the
 *  tag is swapped for the gray "Ended" box, the same box as the coffee
 *  article's "Closed" note. With no text after the "|", the box says
 *  "This event ended on Sunday, December 13, 2026." The label has no year, so
 *  an event that ends in January or February never reads as if it won't
 *  happen that year; the year is in the sentence. The custom text can't contain
 *  two hyphens in a row, since that would end the HTML comment.
 *
 *  The article and event pages revalidate every hour, so a box appears within
 *  an hour of the date passing, with no push needed. */

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const TAG = String.raw`<!--\s*ends:\s*(\d{4}-\d{2}-\d{2})\s*(?:\|\s*([\s\S]*?))?\s*-->`
/** A tag the markdown step wrapped in a paragraph, then a bare tag. */
const WRAPPED = new RegExp(String.raw`<p>\s*` + TAG + String.raw`\s*</p>`, 'g')
const BARE = new RegExp(TAG, 'g')

/** Today's date in Indianapolis as YYYY-MM-DD. */
function indianaTodayIso(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Indiana/Indianapolis',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

/** '2026-12-13' → 'Sunday, December 13, 2026' */
function longDay(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return `${WEEKDAYS[date.getDay()]}, ${MONTHS[m - 1]} ${d}, ${y}`
}

function endedBox(iso: string, text?: string): string {
  const body = text?.trim() || `This event ended on ${longDay(iso)}.`
  return (
    '<div class="bg-stone-100 border-l-4 border-stone-400 pl-4 pr-4 py-3 my-6">' +
    `<p class="text-xs uppercase tracking-widest text-stone-600 font-medium mb-2">Ended</p>` +
    `<p class="mb-0">${body}</p>` +
    '</div>'
  )
}

/** Swaps every "ends" tag whose date has passed for the Ended box. Tags for
 *  dates still ahead are left in place (they're HTML comments, so hidden). */
export function markEndedSections(html: string): string {
  const today = indianaTodayIso()
  const swap = (tag: string, iso: string, text?: string) =>
    iso < today ? endedBox(iso, text) : tag
  return html.replace(WRAPPED, swap).replace(BARE, swap)
}
