import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { COLOR_HEX } from '@/lib/products'
import {
  CATEGORY_OPTIONS,
  COLOR_OPTIONS,
  PRICE_BOUNDS,
  SIZE_OPTIONS,
  type ShopFilters,
  toggleItem,
} from '@/lib/shop'
import { cn } from '@/lib/utils'

const choiceButtonClassName =
  'h-9 min-w-12 rounded-[3px] border px-3 text-xs tracking-[0.12em] uppercase transition-colors duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

const checkboxClassName = 'size-4 accent-foreground'

type FilterDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  filters: ShopFilters
  resultCount: number
  onChange: (patch: Partial<ShopFilters>) => void
  onClear: () => void
}

export function FilterDrawer({
  open,
  onOpenChange,
  filters,
  resultCount,
  onChange,
  onClear,
}: FilterDrawerProps) {
  const [minPrice, maxPrice] = filters.priceRange

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-full gap-0 p-0 sm:max-w-sm">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="font-serif text-2xl font-light text-foreground">Filters</SheetTitle>
          <SheetDescription>
            {`${resultCount} ${resultCount === 1 ? 'piece' : 'pieces'} match`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-8 overflow-y-auto px-6 py-6">
          <FilterGroup legend="Category">
            {CATEGORY_OPTIONS.map((category) => (
              <label key={category} className="flex items-center gap-3 text-sm text-foreground">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(category)}
                  onChange={() => onChange({ categories: toggleItem(filters.categories, category) })}
                  className={checkboxClassName}
                />
                {category}
              </label>
            ))}
          </FilterGroup>

          <FilterGroup legend="Size">
            <div className="flex flex-wrap gap-2">
              {SIZE_OPTIONS.map((size) => {
                const isSelected = filters.sizes.includes(size)
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onChange({ sizes: toggleItem(filters.sizes, size) })}
                    className={cn(
                      choiceButtonClassName,
                      isSelected
                        ? 'border-foreground bg-foreground text-background'
                        : 'border-border text-foreground hover:border-foreground',
                    )}
                  >
                    {size}
                  </button>
                )
              })}
            </div>
          </FilterGroup>

          <FilterGroup legend="Color">
            <div className="flex flex-wrap gap-3">
              {COLOR_OPTIONS.map((color) => {
                const isSelected = filters.colors.includes(color)
                return (
                  <button
                    key={color}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={color}
                    title={color}
                    onClick={() => onChange({ colors: toggleItem(filters.colors, color) })}
                    className={cn(
                      'size-8 rounded-full border border-border transition-shadow duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                      isSelected && 'ring-2 ring-foreground ring-offset-2 ring-offset-background',
                    )}
                    style={{ backgroundColor: COLOR_HEX[color] }}
                  />
                )
              })}
            </div>
          </FilterGroup>

          <FilterGroup legend={`Price: $${minPrice} to $${maxPrice}`}>
            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-2 text-sm text-muted-foreground">
                {`Minimum $${minPrice}`}
                <input
                  type="range"
                  min={PRICE_BOUNDS.min}
                  max={PRICE_BOUNDS.max}
                  step={10}
                  value={minPrice}
                  onChange={(event) =>
                    onChange({
                      priceRange: [Math.min(Number(event.target.value), maxPrice), maxPrice],
                    })
                  }
                  className="w-full accent-foreground"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm text-muted-foreground">
                {`Maximum $${maxPrice}`}
                <input
                  type="range"
                  min={PRICE_BOUNDS.min}
                  max={PRICE_BOUNDS.max}
                  step={10}
                  value={maxPrice}
                  onChange={(event) =>
                    onChange({
                      priceRange: [minPrice, Math.max(Number(event.target.value), minPrice)],
                    })
                  }
                  className="w-full accent-foreground"
                />
              </label>
            </div>
          </FilterGroup>

          <FilterGroup legend="Availability">
            <label className="flex items-center gap-3 text-sm text-foreground">
              <input
                type="checkbox"
                checked={filters.inStockOnly}
                onChange={(event) => onChange({ inStockOnly: event.target.checked })}
                className={checkboxClassName}
              />
              In stock only
            </label>
          </FilterGroup>
        </div>

        <SheetFooter className="flex-row gap-3 border-t border-border px-6 py-5">
          <Button
            variant="ghost"
            onClick={onClear}
            className="flex-1 text-xs tracking-[0.2em] uppercase"
          >
            Clear all
          </Button>
          <Button
            onClick={() => onOpenChange(false)}
            className="flex-1 text-xs tracking-[0.2em] uppercase"
          >
            Show results
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function FilterGroup({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-4">
      <legend className="mb-1 text-xs tracking-[0.2em] text-muted-foreground uppercase">
        {legend}
      </legend>
      {children}
    </fieldset>
  )
}
