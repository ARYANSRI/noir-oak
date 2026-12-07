import Link from 'next/link'

type ShopIntroProps = {
  resultCount: number
}

export function ShopIntro({ resultCount }: ShopIntroProps) {
  return (
    <section
      aria-labelledby="shop-heading"
      className="mx-auto w-full max-w-[1400px] px-6 pt-12 pb-8 md:px-10 md:pt-16"
    >
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-3 text-xs tracking-[0.2em] text-muted-foreground uppercase">
          <li>
            <Link
              href="/"
              className="transition-colors duration-300 ease-in-out hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            Shop
          </li>
        </ol>
      </nav>

      <div className="mt-6 flex items-end justify-between gap-6">
        <div>
          <h1
            id="shop-heading"
            className="font-serif text-[clamp(2.75rem,5.5vw,5rem)] leading-[0.95] font-light tracking-[-0.03em] text-foreground"
          >
            All Products
          </h1>
          <p className="mt-4 text-sm text-muted-foreground md:text-base">
            Considered essentials in natural materials, made to be worn for years.
          </p>
        </div>
        <p aria-live="polite" className="shrink-0 pb-2 text-sm text-muted-foreground">
          {`${resultCount} ${resultCount === 1 ? 'item' : 'items'}`}
        </p>
      </div>
    </section>
  )
}
