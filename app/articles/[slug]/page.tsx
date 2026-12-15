import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllArticleSlugs, getArticle } from '@/lib/content'
import ArticleLayout from '@/components/ArticleLayout'
import ZcsCalendar from '@/components/ZcsCalendar'
import ZcsMilestones from '@/components/ZcsMilestones'
import FallFarmComparison from '@/components/FallFarmComparison'
import FallActivitiesTable from '@/components/FallActivitiesTable'
import IndoorActivitiesTeensTable from '@/components/IndoorActivitiesTeensTable'
import IndoorActivitiesKidsTable from '@/components/IndoorActivitiesKidsTable'
import IndoorActivitiesAdultsTable from '@/components/IndoorActivitiesAdultsTable'
import HolidayAttractionsTable from '@/components/HolidayAttractionsTable'
import { DESTINATIONS } from '@/lib/fall-farms'
import { INDOOR_ACTIVITIES } from '@/lib/indoor-activities-teens'
import { INDOOR_ACTIVITIES as INDOOR_ACTIVITIES_KIDS } from '@/lib/indoor-activities-kids'
import { INDOOR_ACTIVITIES as INDOOR_ACTIVITIES_ADULTS } from '@/lib/indoor-activities-adults'
import { ATTRACTIONS } from '@/lib/holiday-attractions'
import { ZCS_YEAR_PAGES } from '@/lib/zcs-calendar'
import SeasonalGuidesStrip from '@/components/SeasonalGuidesStrip'
import { markEndedSections } from '@/lib/ended-sections'

interface Props {
  params: Promise<{ slug: string }>
}

/** SeasonalGuidesStrip and the "ends" tags (lib/ended-sections.ts) resolve
 *  against today's date on the server, so without this they would be frozen at
 *  build time. */
export const revalidate = 3600

export async function generateStaticParams() {
  return getAllArticleSlugs()
    .filter((slug) => slug !== 'things-to-do')
    .map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  try {
    const { meta } = await getArticle(slug)
    return {
      title: meta.metaTitle,
      description: meta.metaDescription,
      alternates: { canonical: `https://zionsvilleindiana.com/articles/${slug}` },
      openGraph: {
        title: meta.metaTitle,
        description: meta.metaDescription,
        url: `https://zionsvilleindiana.com/articles/${slug}`,
        type: 'article',
        ...(meta.hero_image && {
          images: [{ url: meta.hero_image }],
        }),
      },
    }
  } catch {
    return {}
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params

  try {
    const { meta, contentHtml } = await getArticle(slug)

    return (
      <ArticleLayout
        meta={meta}
        contentHtml={markEndedSections(contentHtml)}
        pathPrefix="/articles"
        {...(slug === 'pumpkin-patches-corn-mazes-near-indianapolis'
          ? {
              // Built from the same data the comparison table reads, so the
              // schema cannot drift from what is on the page.
              itemListName: 'Fall farms and orchards near Zionsville and Indianapolis',
              itemList: DESTINATIONS.map((d) => ({
                name: d.name,
                href: `#${d.anchor}`,
                description: d.highlights,
              })),
            }
          : slug === 'indoor-things-to-do-tweens-teens'
            ? {
                // Same idea: the schema list comes from the table's own data.
                itemListName: 'Indoor things to do for tweens and teens near Zionsville and NW Indianapolis',
                itemList: INDOOR_ACTIVITIES.map((a) => ({
                  name: a.name,
                  href: `#${a.anchor}`,
                  description: a.what,
                })),
              }
            : slug === 'indoor-things-to-do-kids'
              ? {
                  itemListName: 'Indoor things to do for young kids near Zionsville and NW Indianapolis',
                  itemList: INDOOR_ACTIVITIES_KIDS.map((a) => ({
                    name: a.name,
                    href: `#${a.anchor}`,
                    description: a.what,
                  })),
                }
              : slug === 'indoor-things-to-do-adults'
                ? {
                    itemListName: 'Indoor things to do for adults near Zionsville and NW Indianapolis',
                    itemList: INDOOR_ACTIVITIES_ADULTS.map((a) => ({
                      name: a.name,
                      href: `#${a.anchor}`,
                      description: a.what,
                    })),
                  }
                : slug === 'christmas-holiday-attractions-near-indianapolis'
                  ? {
                      itemListName: 'Christmas lights and holiday attractions near Zionsville and Indianapolis',
                      itemList: ATTRACTIONS.map((a) => ({
                        name: a.name,
                        href: `#${a.anchor}`,
                        description: a.highlights,
                      })),
                    }
                  : {})}
        injectAt={
          slug === 'pumpkin-patches-corn-mazes-near-indianapolis'
            ? '<!-- FALL_FARM_COMPARISON -->'
            : slug === 'fall-activities-zionsville'
              ? '<!-- FALL_ACTIVITIES_TABLE -->'
              : slug === 'indoor-things-to-do-tweens-teens' ||
                  slug === 'indoor-things-to-do-kids' ||
                  slug === 'indoor-things-to-do-adults'
                ? '<!-- INDOOR_ACTIVITIES_TABLE -->'
                : slug === 'christmas-holiday-attractions-near-indianapolis'
                  ? '<!-- HOLIDAY_ATTRACTIONS_TABLE -->'
                  : undefined
        }
      >
        {slug === 'zcs-school-calendar' && (
          <>
            <ZcsMilestones />
            {/* Between the milestone dates and the calendar — people have the
                date they came for, and it stays above the fold. */}
            <SeasonalGuidesStrip kind="schoolBreak" className="mb-8" />
            <ZcsCalendar />
          </>
        )}
        {ZCS_YEAR_PAGES[slug] && <ZcsMilestones events={ZCS_YEAR_PAGES[slug]} />}
        {slug === 'pumpkin-patches-corn-mazes-near-indianapolis' && <FallFarmComparison />}
        {slug === 'fall-activities-zionsville' && (
          <>
            {/* Out of season: points readers to the guides that are live now. */}
            <SeasonalGuidesStrip tone="plain" className="mb-8" />
            <FallActivitiesTable />
          </>
        )}
        {slug === 'indoor-things-to-do-tweens-teens' && <IndoorActivitiesTeensTable />}
        {slug === 'indoor-things-to-do-kids' && <IndoorActivitiesKidsTable />}
        {slug === 'indoor-things-to-do-adults' && <IndoorActivitiesAdultsTable />}
        {slug === 'christmas-holiday-attractions-near-indianapolis' && <HolidayAttractionsTable />}
      </ArticleLayout>
    )
  } catch {
    notFound()
  }
}
