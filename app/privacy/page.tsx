import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Breadcrumb from '@/components/ui/Breadcrumb'

export const metadata: Metadata = {
  title: 'Privacy Policy — ZionsvilleIndiana.com',
  description: 'Privacy policy for ZionsvilleIndiana.com — how we collect and use information.',
  alternates: { canonical: 'https://zionsvilleindiana.com/privacy' },
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <Breadcrumb items={[{ label: 'Privacy Policy', href: '/privacy' }]} />

        <div className="mt-6 mb-10">
          <h1 className="font-display text-4xl text-stone-900">Privacy Policy</h1>
          <p className="text-stone-500 mt-2">Last updated: December 17, 2026</p>
        </div>

        <div className="prose-village">
          <h2>Overview</h2>
          <p>
            ZionsvilleIndiana.com is a community guide to events, businesses, and life in
            Zionsville, Indiana. This privacy policy explains what information we collect,
            how we use it, and your choices.
          </p>

          <h2>Information We Collect</h2>
          <p>
            You can browse our website without creating an account. If you subscribe to our
            newsletter, we collect the email address you provide and information associated
            with your subscription.
          </p>
          <p>
            When you visit the website, our hosting and analytics services may automatically
            collect technical and usage information, such as your IP address, browser type,
            device information, approximate location, referring websites, and pages visited.
            This information helps us operate, protect, and improve the website.
          </p>

          <h2>Website Analytics and Cookies</h2>
          <p>
            We use <strong>Google Analytics 4 (GA4)</strong> to understand how visitors use
            our website and which content is most useful. Google Analytics may collect
            information about page visits, interactions, session duration, approximate
            geographic location, devices, and traffic sources. It may use cookies and similar
            technologies to measure website activity.
          </p>
          <p>
            You can manage or delete cookies through your browser settings. You can also use the{' '}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank"
              rel="noopener noreferrer" className="text-brick-600 hover:text-brick-700">
              Google Analytics Opt-out Browser Add-on
            </a>. For more information, see{' '}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank"
              rel="noopener noreferrer" className="text-brick-600 hover:text-brick-700">
              how Google uses information from sites that use its services
            </a>.
          </p>

          <h2>Newsletter</h2>
          <p>
            We use beehiiv to manage subscriptions and deliver our newsletter. When you
            subscribe, beehiiv processes your email address and may record subscription
            details, signup source, and technical information associated with your signup.
          </p>
          <p>
            Newsletter analytics may record email opens and link clicks through tracking
            pixels and similar technologies. We use this information to understand reader
            interests, measure newsletter performance, and improve our content.
          </p>
          <p>
            We do not sell or rent subscribers’ email addresses or share them with advertisers
            for their own marketing purposes. We use service providers to manage and deliver
            the newsletter. You can unsubscribe at any time using the unsubscribe link in
            each newsletter.
          </p>
          <p>
            For more information about beehiiv, see its{' '}
            <a href="https://www.beehiiv.com/privacy" target="_blank"
              rel="noopener noreferrer" className="text-brick-600 hover:text-brick-700">
              Privacy Policy
            </a>.
          </p>

          <h2>Third-Party Services and Links</h2>
          <p>
            We use third-party services to host the website, measure traffic, and manage
            newsletter subscriptions. These providers may process information as needed
            to deliver their services. Information may also be disclosed when required by law
            or when necessary to protect the security of the website and its visitors.
          </p>
          <p>
            Our website links to external business websites, event pages, government resources,
            and other websites. Embedded content, such as maps, may also be provided by third
            parties that use their own cookies or collect technical information when loaded.
            External websites and services are subject to their own privacy policies.
          </p>

          <h2>Google Calendar</h2>
          <p>
            The community events calendar uses the Google Calendar API to display event
            information. If you follow a link to Google Calendar or add an event to your own
            calendar, your use of that service is subject to Google’s privacy policy.
          </p>

          <h2>Data Retention and Your Choices</h2>
          <p>
            Information may be retained as needed to operate the website, manage newsletter
            subscriptions, honor unsubscribe requests, and meet applicable legal obligations.
            Retention periods may vary depending on the information and service involved.
            You can manage cookies through your browser and unsubscribe from the newsletter
            at any time.
          </p>

          <h2>Children's Privacy</h2>
          <p>
            This website is not directed at children under 13, and we do not knowingly
            collect personal information from children under 13.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. Changes will be reflected
            by updating the date at the top of this page.
          </p>

          {/*
          <h2>Contact</h2>
          <p>
            If you have questions about this privacy policy, you can reach us at{' '}
            <a href="mailto:hello@zionsvilleindiana.com" className="text-brick-600 hover:text-brick-700">
              
            </a>.
          </p>
          */}
        </div>

        <div className="mt-12 pt-6 border-t border-stone-200 flex flex-wrap gap-6">
          <Link href="/disclaimer" className="text-sm text-brick-600 hover:text-brick-700 font-medium">
            Disclaimer →
          </Link>
          <Link href="/about" className="text-sm text-brick-600 hover:text-brick-700 font-medium">
            About Zionsville →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
