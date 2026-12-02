import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Lora, Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const display = Lora({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://zionsvilleindiana.com'),
  // No `template` here. Almost every page's metaTitle already contains
  // "Zionsville", so appending the site name pushed most rendered titles past
  // 60 characters and repeated the word twice in one line. Pages set their own
  // full title; this default covers the homepage only.
  title: 'Zionsville Indiana — Events, Parks & Village Guide',
  description:
    'Your guide to Zionsville, Indiana. Browse the 2026 events calendar, explore downtown shops and restaurants, and find parks and trails in the village.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://zionsvilleindiana.com',
    siteName: 'Zionsville Indiana',
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: { index: true, follow: true },
}

const GA_ID = 'G-25FXRPT58S'

export default function RootLayout({ children }: { children: ReactNode }) {
  const isProd = process.env.NODE_ENV === 'production'

  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        {/* WebSite schema — tells Google what to display as the site name in search results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Zionsville Indiana',
              alternateName: 'ZionsvilleIndiana.com',
              url: 'https://zionsvilleindiana.com',
            }),
          }}
        />
        {/* Google Analytics — only loads in production, and only fires
            for the primary hostname (skips localhost + Vercel preview URLs). */}
        {isProd && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  if (window.location.hostname === 'zionsvilleindiana.com') {
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_ID}');

                    // Video plays on self-hosted videos (GA4's own video
                    // tracking only covers YouTube embeds). Media events don't
                    // bubble, so these listen in the capture phase. Videos
                    // that autoplay are skipped, so only real plays count.
                    // video_start is sent once per video per page view.
                    var startedVideos = new WeakSet();
                    function videoParams(v) {
                      var url = v.currentSrc || v.src || '';
                      return {
                        video_title: url.split('/').pop().split('?')[0],
                        video_url: url,
                        video_provider: 'zionsvilleindiana.com',
                      };
                    }
                    document.addEventListener('play', function (e) {
                      var v = e.target;
                      if (!(v instanceof HTMLVideoElement) || v.autoplay || startedVideos.has(v)) return;
                      startedVideos.add(v);
                      gtag('event', 'video_start', videoParams(v));
                    }, true);
                    document.addEventListener('ended', function (e) {
                      var v = e.target;
                      if (!(v instanceof HTMLVideoElement) || v.autoplay) return;
                      gtag('event', 'video_complete', videoParams(v));
                    }, true);
                  }
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="bg-stone-50 text-stone-800 font-sans font-medium antialiased">
        {children}
      </body>
    </html>
  )
}
