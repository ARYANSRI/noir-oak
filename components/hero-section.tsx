import Image from 'next/image'
import Link from 'next/link'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const HERO_IMAGE_SRC =
  'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=2400&q=80'

const primaryButtonClassName =
  'h-12 rounded-[3px] bg-background px-9 text-sm tracking-[0.2em] text-foreground uppercase transition-colors duration-300 ease-in-out hover:bg-accent hover:text-accent-foreground'

const secondaryButtonClassName =
  'h-12 rounded-[3px] border-background bg-transparent px-9 text-sm tracking-[0.2em] text-background uppercase transition-colors duration-300 ease-in-out hover:border-background hover:bg-background hover:text-foreground'

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex h-[calc(100svh-6.25rem)] min-h-[560px] w-full overflow-hidden md:h-[calc(100svh-7.25rem)]"
    >
      <Image
        src={HERO_IMAGE_SRC}
        alt="Leather brogues in an open box beside a camel check throw, a wristwatch and folded navy tailoring"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[center_60%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-foreground/55" />

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-12 content-end px-6 pb-40 md:px-10 md:pb-36">
        <div className="col-span-12 lg:col-span-10 xl:col-span-9">
          <h1
            id="hero-heading"
            className="font-serif text-[clamp(3.5rem,10.5vw,10rem)] leading-[0.9] font-light tracking-[-0.035em] text-balance text-background"
          >
            <span className="block motion-safe:animate-[rise-in_1.2s_cubic-bezier(0.22,1,0.36,1)_0.15s_both]">
              Quiet Luxury,
            </span>
            <span className="block italic motion-safe:animate-[rise-in_1.2s_cubic-bezier(0.22,1,0.36,1)_0.35s_both]">
              Everyday.
            </span>
          </h1>

          <p className="mt-8 max-w-md text-base leading-relaxed text-background/90 motion-safe:animate-[rise-in_1.2s_cubic-bezier(0.22,1,0.36,1)_0.5s_both] md:text-lg">
            Considered essentials in natural materials and hand-finished leather, made to be worn every day and to look better with every year.
          </p>

          <div className="mt-10 flex flex-col gap-3 motion-safe:animate-[rise-in_1.2s_cubic-bezier(0.22,1,0.36,1)_0.65s_both] sm:flex-row sm:gap-4">
            <Link href="/shop" className={cn(buttonVariants({ size: 'lg' }), primaryButtonClassName)}>
              Shop Collection
            </Link>
            <Link
              href="/shop"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                secondaryButtonClassName,
              )}
            >
              Explore Lookbook
            </Link>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-3 text-background md:bottom-10"
      >
        <span className="text-sm tracking-[0.2em] uppercase">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-background/30">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-background motion-safe:animate-[scroll-hint_2.2s_ease-in-out_infinite]" />
        </span>
      </div>
    </section>
  )
}
