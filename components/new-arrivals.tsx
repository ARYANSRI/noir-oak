import Image from 'next/image'
import Link from 'next/link'

import { COLOR_HEX, products } from '@/lib/products'
import { formatPrice } from '@/lib/shop'
import { unsplashImageUrl } from '@/lib/unsplash'

const newArrivalIds = [
  'linen-column-dress',
  'belted-wool-coat',
  'ribbed-knit-crewneck',
  'open-weave-poncho',
]

const newArrivalProducts = newArrivalIds
  .map((id) => products.find((product) => product.id === id))
  .filter((product): product is (typeof products)[number] => Boolean(product))

const productImageSizes = '(min-width: 768px) 25vw, 50vw'

export function NewArrivals() {
  return (
    <section
      id="shop"
      aria-labelledby="new-arrivals-heading"
      className="mx-auto w-full max-w-[1400px] px-6 py-20 md:px-10 md:py-32"
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">New Arrivals</p>
          <h2
            id="new-arrivals-heading"
            className="mt-4 font-serif text-[clamp(2.75rem,5.5vw,5rem)] leading-[0.95] font-light tracking-[-0.03em] text-foreground"
          >
            Just Landed
          </h2>
        </div>
        <Link
          href="/shop"
          className="relative shrink-0 pb-1 text-sm tracking-[0.2em] text-foreground uppercase after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-foreground after:transition-transform after:duration-300 after:ease-in-out hover:after:origin-left hover:after:scale-x-100"
        >
          View all
        </Link>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-16 md:grid-cols-4 md:gap-x-6">
        {newArrivalProducts.map((product) => (
          <li key={product.id}>
            <Link href={`/shop/${product.id}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[3px] bg-muted">
                <Image
                  src={unsplashImageUrl(product.photoId, 800)}
                  alt={product.name}
                  fill
                  sizes={productImageSizes}
                  className="object-cover transition-opacity duration-300 ease-in-out"
                />
                <Image
                  src={unsplashImageUrl(product.hoverPhotoId, 800)}
                  alt={`${product.name} alternate view`}
                  fill
                  sizes={productImageSizes}
                  className="object-cover opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="text-sm tracking-[0.02em] text-foreground">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{formatPrice(product.price)}</p>
              </div>
            </Link>
            <ul aria-label="Available colors" className="mt-3 flex gap-2">
              {product.colors.map((color) => (
                <li
                  key={color}
                  className="size-3 rounded-full border border-border"
                  style={{ backgroundColor: COLOR_HEX[color] }}
                >
                  <span className="sr-only">{color}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
