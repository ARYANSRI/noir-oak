import type { Metadata } from 'next'

import { AnnouncementBar } from '@/components/announcement-bar'
import { ShopCatalog } from '@/components/shop/shop-catalog'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Shop | NOIR & OAK',
  description:
    'Browse every piece from NOIR & OAK: women, men, and accessories in natural materials, made to be worn for years.',
}

const CART_ITEM_COUNT = 0

export default function ShopPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <SiteHeader cartCount={CART_ITEM_COUNT} />
      <main id="main">
        <ShopCatalog />
      </main>
      <SiteFooter />
    </>
  )
}
