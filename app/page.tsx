import { AnnouncementBar } from '@/components/announcement-bar'
import { BrandStatement } from '@/components/brand-statement'
import { FeaturedCategories } from '@/components/featured-categories'
import { HeroSection } from '@/components/hero-section'
import { NewArrivals } from '@/components/new-arrivals'
import { NewsletterSignup } from '@/components/newsletter-signup'
import { Reveal } from '@/components/reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SplitFeature } from '@/components/split-feature'
import { Testimonials } from '@/components/testimonials'

const CART_ITEM_COUNT = 0

export default function HomePage() {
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
        <HeroSection />
        <Reveal>
          <FeaturedCategories />
        </Reveal>
        <Reveal>
          <NewArrivals />
        </Reveal>
        <Reveal>
          <BrandStatement />
        </Reveal>
        <Reveal>
          <SplitFeature />
        </Reveal>
        <Reveal>
          <Testimonials />
        </Reveal>
        <Reveal>
          <NewsletterSignup />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  )
}
