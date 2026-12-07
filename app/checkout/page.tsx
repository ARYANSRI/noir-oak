import type { Metadata } from 'next'

import { AnnouncementBar } from '@/components/announcement-bar'
import { CheckoutClient } from '@/components/checkout/checkout-client'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Checkout | NOIR & OAK',
  description: 'Complete your NOIR & OAK order.',
}

export default function CheckoutPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <SiteHeader cartCount={0} />
      <main id="main">
        <CheckoutClient />
      </main>
      <SiteFooter />
    </>
  )
}
