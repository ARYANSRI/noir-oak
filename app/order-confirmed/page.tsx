import type { Metadata } from 'next'

import { AnnouncementBar } from '@/components/announcement-bar'
import { OrderConfirmedClient } from '@/components/order-confirmed/order-confirmed-client'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Order Confirmed | NOIR & OAK',
  description: 'Thank you for your NOIR & OAK order.',
}

export default function OrderConfirmedPage() {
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
        <OrderConfirmedClient />
      </main>
      <SiteFooter />
    </>
  )
}
