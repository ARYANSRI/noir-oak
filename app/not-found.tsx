import type { Metadata } from 'next'
import Link from 'next/link'

import { AnnouncementBar } from '@/components/announcement-bar'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Page Not Found | NOIR & OAK',
  description: 'The page you requested could not be found.',
}

export default function NotFound() {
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
      <main
        id="main"
        className="mx-auto flex w-full max-w-[1400px] flex-col items-center justify-center px-4 py-28 text-center md:px-10 md:py-36"
      >
        <p className="text-xs tracking-[0.25em] text-muted-foreground uppercase">404</p>
        <h1 className="mt-3 font-serif text-4xl font-light text-foreground md:text-5xl">
          This page has wandered off.
        </h1>
        <p className="mt-4 max-w-md text-sm text-muted-foreground">
          The piece or page you are looking for is no longer here.
        </p>
        <Link
          href="/shop"
          className={cn(
            buttonVariants(),
            'mt-8 h-11 rounded-none px-8 text-xs tracking-[0.2em] uppercase',
          )}
        >
          Back to shop
        </Link>
      </main>
      <SiteFooter />
    </>
  )
}
