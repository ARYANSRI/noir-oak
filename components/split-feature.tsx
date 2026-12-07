import Image from 'next/image'
import Link from 'next/link'

import { buttonVariants } from '@/components/ui/button'
import { unsplashImageUrl } from '@/lib/unsplash'
import { cn } from '@/lib/utils'

const outlineButtonClassName =
  'h-12 rounded-[3px] border-foreground bg-transparent px-9 text-sm tracking-[0.2em] text-foreground uppercase transition-colors duration-300 ease-in-out hover:bg-foreground hover:text-background'

export function SplitFeature() {
  return (
    <section
      aria-labelledby="split-feature-heading"
      className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:px-10 md:py-32"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-muted md:aspect-[3/4]">
        <Image
          src={unsplashImageUrl('photo-1556905055-8f358a7a47b2', 1400)}
          alt="NOIR & OAK atelier craftsmanship in natural fibers"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col items-start gap-8 md:pr-12">
        <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">The Atelier</p>
        <h2
          id="split-feature-heading"
          className="font-serif text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.95] font-light tracking-[-0.03em] text-balance text-foreground"
        >
          Made slowly, by hand
        </h2>
        <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
          {'Each piece is cut in small runs from full-grain leather and natural fibers, then finished by hand in partner workshops. We design for the wardrobe you already own.'}
        </p>
        <Link
          href="/shop"
          className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), outlineButtonClassName)}
        >
          Discover the Process
        </Link>
      </div>
    </section>
  )
}
