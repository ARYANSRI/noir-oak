'use client'

import { useMemo, useState } from 'react'

import { ActiveFilterChips, type FilterChip } from '@/components/shop/active-filter-chips'
import { FilterDrawer } from '@/components/shop/filter-drawer'
import { LoadMore } from '@/components/shop/load-more'
import { ProductGrid } from '@/components/shop/product-grid'
import { ShopIntro } from '@/components/shop/shop-intro'
import { type GridColumns, ShopToolbar } from '@/components/shop/shop-toolbar'
import { products } from '@/lib/products'
import {
  countActiveFilters,
  DEFAULT_FILTERS,
  filterProducts,
  formatPrice,
  isPriceFiltered,
  PAGE_SIZE,
  PRICE_BOUNDS,
  type ShopFilters,
  type SortValue,
  sortProducts,
  toggleItem,
} from '@/lib/shop'

export function ShopCatalog() {
  const [filters, setFilters] = useState<ShopFilters>(DEFAULT_FILTERS)
  const [sort, setSort] = useState<SortValue>('featured')
  const [columns, setColumns] = useState<GridColumns>(4)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [wishlist, setWishlist] = useState<ReadonlySet<string>>(() => new Set())

  const results = useMemo(
    () => sortProducts(filterProducts(products, filters), sort),
    [filters, sort],
  )
  const visibleProducts = results.slice(0, visibleCount)
  const resultsKey = `${sort}|${JSON.stringify(filters)}`

  function updateFilters(patch: Partial<ShopFilters>) {
    setFilters((current) => ({ ...current, ...patch }))
    setVisibleCount(PAGE_SIZE)
  }

  function clearFilters() {
    setFilters(DEFAULT_FILTERS)
    setVisibleCount(PAGE_SIZE)
  }

  function changeSort(nextSort: SortValue) {
    setSort(nextSort)
    setVisibleCount(PAGE_SIZE)
  }

  function toggleWishlist(productId: string) {
    setWishlist((current) => {
      const next = new Set(current)
      if (next.has(productId)) next.delete(productId)
      else next.add(productId)
      return next
    })
  }

  const chips: FilterChip[] = [
    ...filters.categories.map((category) => ({
      id: `category-${category}`,
      label: category,
      onRemove: () => updateFilters({ categories: toggleItem(filters.categories, category) }),
    })),
    ...filters.sizes.map((size) => ({
      id: `size-${size}`,
      label: `Size ${size}`,
      onRemove: () => updateFilters({ sizes: toggleItem(filters.sizes, size) }),
    })),
    ...filters.colors.map((color) => ({
      id: `color-${color}`,
      label: color,
      onRemove: () => updateFilters({ colors: toggleItem(filters.colors, color) }),
    })),
    ...(isPriceFiltered(filters)
      ? [
          {
            id: 'price',
            label: `${formatPrice(filters.priceRange[0])} to ${formatPrice(filters.priceRange[1])}`,
            onRemove: () =>
              updateFilters({ priceRange: [PRICE_BOUNDS.min, PRICE_BOUNDS.max] }),
          },
        ]
      : []),
    ...(filters.inStockOnly
      ? [{ id: 'in-stock', label: 'In stock', onRemove: () => updateFilters({ inStockOnly: false }) }]
      : []),
  ]

  return (
    <>
      <ShopIntro resultCount={results.length} />
      <ShopToolbar
        activeFilterCount={countActiveFilters(filters)}
        sort={sort}
        columns={columns}
        onSortChange={changeSort}
        onColumnsChange={setColumns}
        onOpenFilters={() => setIsFilterOpen(true)}
      />
      <FilterDrawer
        open={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        filters={filters}
        resultCount={results.length}
        onChange={updateFilters}
        onClear={clearFilters}
      />
      <div className="mx-auto w-full max-w-[1400px] px-6 pb-24 md:px-10">
        <ActiveFilterChips chips={chips} onClearAll={clearFilters} />
        <ProductGrid
          products={visibleProducts}
          columns={columns}
          resultsKey={resultsKey}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
          onClearFilters={clearFilters}
        />
        {results.length > 0 && (
          <LoadMore
            shown={visibleProducts.length}
            total={results.length}
            onLoadMore={() => setVisibleCount((count) => count + PAGE_SIZE)}
          />
        )}
      </div>
    </>
  )
}
