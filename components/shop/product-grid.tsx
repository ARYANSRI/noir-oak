import { ProductCard } from '@/components/shop/product-card'
import type { GridColumns } from '@/components/shop/shop-toolbar'
import { Button } from '@/components/ui/button'
import type { Product } from '@/lib/products'
import { cn } from '@/lib/utils'

type ProductGridProps = {
  products: Product[]
  columns: GridColumns
  resultsKey: string
  wishlist: ReadonlySet<string>
  onToggleWishlist: (productId: string) => void
  onClearFilters: () => void
}

export function ProductGrid({
  products,
  columns,
  resultsKey,
  wishlist,
  onToggleWishlist,
  onClearFilters,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 py-24 text-center">
        <p className="font-serif text-2xl font-light text-foreground">
          No pieces match these filters.
        </p>
        <Button variant="outline" onClick={onClearFilters} className="h-11 px-8 text-xs tracking-[0.2em] uppercase">
          Clear all
        </Button>
      </div>
    )
  }

  return (
    <ul
      key={resultsKey}
      className={cn(
        'mt-8 grid grid-cols-2 gap-x-4 gap-y-12 motion-safe:animate-[fade-in_500ms_ease-out] md:mt-10 md:gap-x-6',
        columns === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3',
      )}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isWishlisted={wishlist.has(product.id)}
          onToggleWishlist={onToggleWishlist}
        />
      ))}
    </ul>
  )
}
