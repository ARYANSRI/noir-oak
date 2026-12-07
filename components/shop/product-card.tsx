'use client'

import { Heart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { COLOR_HEX, type Product } from '@/lib/products'
import { formatPrice } from '@/lib/shop'
import { unsplashImageUrl } from '@/lib/unsplash'

const productImageSizes = '(min-width: 768px) 25vw, 50vw'

type ProductCardProps = {
  product: Product
  isWishlisted: boolean
  onToggleWishlist: (productId: string) => void
}

export function ProductCard({ product, isWishlisted, onToggleWishlist }: ProductCardProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const badge = !product.inStock ? 'SOLD OUT' : product.isNew ? 'NEW' : null
  const wishlistLabel = isWishlisted
    ? `Remove ${product.name} from wishlist`
    : `Add ${product.name} to wishlist`

  return (
    <li className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-muted">
        {!isLoaded && (
          <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-muted" />
        )}
        <Image
          src={unsplashImageUrl(product.photoId, 800)}
          alt={product.name}
          fill
          sizes={productImageSizes}
          onLoad={() => setIsLoaded(true)}
          className="object-cover transition-opacity duration-300 ease-in-out"
        />
        <Image
          src={unsplashImageUrl(product.hoverPhotoId, 800)}
          alt={`${product.name} alternate view`}
          fill
          sizes={productImageSizes}
          className="object-cover opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
        />

        {badge && (
          <span className="absolute top-3 left-3 bg-background px-2 py-1 text-[0.65rem] tracking-[0.2em] text-foreground uppercase">
            {badge}
          </span>
        )}

        <button
          type="button"
          aria-pressed={isWishlisted}
          aria-label={wishlistLabel}
          onClick={() => onToggleWishlist(product.id)}
          className="absolute top-3 right-3 z-10 flex size-9 items-center justify-center rounded-full bg-background text-foreground transition-opacity duration-300 ease-in-out focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100"
        >
          <Heart className="size-4" aria-hidden="true" fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        <div className="absolute inset-x-0 bottom-0 z-10 bg-background md:translate-y-full md:transition-transform md:duration-300 md:ease-out md:group-focus-within:translate-y-0 md:group-hover:translate-y-0">
          <button
            type="button"
            disabled={!product.inStock}
            className="w-full py-3.5 text-xs tracking-[0.2em] text-foreground uppercase transition-colors duration-300 ease-in-out hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:text-muted-foreground disabled:hover:bg-transparent"
          >
            {product.inStock ? 'Quick Add' : 'Sold Out'}
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-sm tracking-[0.02em] text-foreground">{product.name}</h3>
        <p className="text-sm text-muted-foreground">{formatPrice(product.price)}</p>
      </div>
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
      <Link
        href={`/shop/${product.id}`}
        aria-label={product.name}
        className="absolute inset-0 z-0 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      />
    </li>
  )
}
