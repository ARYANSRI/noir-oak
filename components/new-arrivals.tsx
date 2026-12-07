import Image from 'next/image'
import Link from 'next/link'

import { unsplashImageUrl } from '@/lib/unsplash'

type Swatch = { name: string; hex: string }

const products: {
  name: string
  price: string
  photoId: string
  hoverPhotoId: string
  swatches: Swatch[]
}[] = [
  {
    name: 'Linen Column Dress',
    price: '$240',
    photoId: 'photo-1490481651871-ab68de25d43d',
    hoverPhotoId: 'photo-1515886657613-9f3515b0c78f',
    swatches: [
      { name: 'Oat', hex: '#E7E2DA' },
      { name: 'Ink', hex: '#111111' },
    ],
  },
  {
    name: 'Brushed Wool Coat',
    price: '$690',
    photoId: 'photo-1496747611176-843222e1e57c',
    hoverPhotoId: 'photo-1617137968427-85924c800a22',
    swatches: [
      { name: 'Stone', hex: '#6E6A63' },
      { name: 'Sand', hex: '#C9B8A3' },
    ],
  },
  {
    name: 'Ribbed Knit Crewneck',
    price: '$160',
    photoId: 'photo-1521572163474-6864f9cf17ab',
    hoverPhotoId: 'photo-1523381210434-271e8be1f52b',
    swatches: [
      { name: 'Oat', hex: '#E7E2DA' },
      { name: 'Stone', hex: '#6E6A63' },
      { name: 'Ink', hex: '#111111' },
    ],
  },
  {
    name: 'Open-Weave Poncho',
    price: '$184',
    photoId: 'photo-1434389677669-e08b4cac3105',
    hoverPhotoId: 'photo-1594633312681-425c7b97ccd1',
    swatches: [
      { name: 'Oat', hex: '#E7E2DA' },
      { name: 'Sand', hex: '#C9B8A3' },
    ],
  },
]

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
          href="#shop"
          className="relative shrink-0 pb-1 text-sm tracking-[0.2em] text-foreground uppercase after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-foreground after:transition-transform after:duration-300 after:ease-in-out hover:after:origin-left hover:after:scale-x-100"
        >
          View all
        </Link>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-16 md:grid-cols-4 md:gap-x-6">
        {products.map((product) => (
          <li key={product.name}>
            <Link href="#shop" className="group block">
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
                <p className="text-sm text-muted-foreground">{product.price}</p>
              </div>
            </Link>
            <ul aria-label="Available colors" className="mt-3 flex gap-2">
              {product.swatches.map((swatch) => (
                <li
                  key={swatch.name}
                  className="size-3 rounded-full border border-border"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span className="sr-only">{swatch.name}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
