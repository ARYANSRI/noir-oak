import type { Category, ColorName, Product, Size } from '@/lib/products'

export const PAGE_SIZE = 8

export const PRICE_BOUNDS = { min: 0, max: 800 } as const

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
] as const

export type SortValue = (typeof SORT_OPTIONS)[number]['value']

export const CATEGORY_OPTIONS: Category[] = ['Women', 'Men', 'Accessories']
export const SIZE_OPTIONS: Size[] = ['XS', 'S', 'M', 'L', 'XL', 'One size']
export const COLOR_OPTIONS: ColorName[] = ['Oat', 'Sand', 'Stone', 'Ink']

export type ShopFilters = {
  categories: Category[]
  sizes: Size[]
  colors: ColorName[]
  priceRange: [number, number]
  inStockOnly: boolean
}

export const DEFAULT_FILTERS: ShopFilters = {
  categories: [],
  sizes: [],
  colors: [],
  priceRange: [PRICE_BOUNDS.min, PRICE_BOUNDS.max],
  inStockOnly: false,
}

export function isPriceFiltered({ priceRange: [min, max] }: ShopFilters) {
  return min !== PRICE_BOUNDS.min || max !== PRICE_BOUNDS.max
}

export function countActiveFilters(filters: ShopFilters) {
  return (
    filters.categories.length +
    filters.sizes.length +
    filters.colors.length +
    (isPriceFiltered(filters) ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0)
  )
}

export function toggleItem<T>(items: T[], item: T): T[] {
  return items.includes(item) ? items.filter((current) => current !== item) : [...items, item]
}

export function formatPrice(price: number) {
  return `$${price}`
}

function matchesFilters(product: Product, filters: ShopFilters) {
  const [minPrice, maxPrice] = filters.priceRange

  if (filters.categories.length > 0 && !filters.categories.includes(product.category)) return false
  if (filters.sizes.length > 0 && !product.sizes.some((size) => filters.sizes.includes(size)))
    return false
  if (filters.colors.length > 0 && !product.colors.some((color) => filters.colors.includes(color)))
    return false
  if (product.price < minPrice || product.price > maxPrice) return false
  if (filters.inStockOnly && !product.inStock) return false

  return true
}

export function filterProducts(products: Product[], filters: ShopFilters) {
  return products.filter((product) => matchesFilters(product, filters))
}

export function sortProducts(products: Product[], sort: SortValue) {
  const sorted = [...products]

  switch (sort) {
    case 'newest':
      return sorted.sort((a, b) => b.addedOn.localeCompare(a.addedOn))
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'featured':
      return sorted.sort((a, b) => a.featuredRank - b.featuredRank)
  }
}
