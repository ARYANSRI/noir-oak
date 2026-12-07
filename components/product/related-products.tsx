'use client'

import { useState } from 'react'

import { ProductCard } from '@/components/shop/product-card'
import type { Product } from '@/lib/products'

type RelatedProductsProps = {
  products: Product[]
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  const [wishlistIds, setWishlistIds] = useState<string[]>([])

  function toggleWishlist(productId: string) {
    setWishlistIds((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    )
  }

  return (
    <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isWishlisted={wishlistIds.includes(product.id)}
          onToggleWishlist={toggleWishlist}
        />
      ))}
    </ul>
  )
}
