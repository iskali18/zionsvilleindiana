import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Breadcrumb from '@/components/ui/Breadcrumb'
import BeehiivForm from '@/components/BeehiivForm'

export const metadata: Metadata = {
  title: 'Zionsville Newsletter: Local Events & Things to Do',
  description:
    'Sign up for the free ZionsvilleIndiana.com newsletter for upcoming events, new local guides, and seasonal things to do in Zionsville, Indiana.',
  alternates: { canonical: 'https://zionsvilleindiana.com/newsletter' },
}

export default function NewsletterPage() {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <Breadcrumb items={[{ label: 'Newsletter', href: '/newsletter' }]} />

        <h1 className="font-display text-4xl text-stone-900 mt-6 mb-4">Zionsville Newsletter</h1>
        <p className="text-stone-600 leading-relaxed mb-8">
          Sign up to receive upcoming events, new local guides, and seasonal things to do in
          Zionsville. The free newsletter is coming soon and will be sent once a week or less.
        </p>

        <BeehiivForm form="slim" />
      </main>
      <Footer />
    </>
  )
}
