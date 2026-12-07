import { Grid2x2, Grid3x3, SlidersHorizontal } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { SORT_OPTIONS, type SortValue } from '@/lib/shop'
import { cn } from '@/lib/utils'

export type GridColumns = 3 | 4

const columnOptions = [
  { value: 3, label: 'Three columns', Icon: Grid2x2 },
  { value: 4, label: 'Four columns', Icon: Grid3x3 },
] as const

type ShopToolbarProps = {
  activeFilterCount: number
  sort: SortValue
  columns: GridColumns
  onSortChange: (sort: SortValue) => void
  onColumnsChange: (columns: GridColumns) => void
  onOpenFilters: () => void
}

export function ShopToolbar({
  activeFilterCount,
  sort,
  columns,
  onSortChange,
  onColumnsChange,
  onOpenFilters,
}: ShopToolbarProps) {
  return (
    <div className="sticky top-16 z-30 border-b border-border bg-background md:top-20">
      <div className="mx-auto flex h-14 w-full max-w-[1400px] items-center justify-between gap-4 px-6 md:px-10">
        <Button
          variant="outline"
          onClick={onOpenFilters}
          className="h-9 gap-2 px-4 text-xs tracking-[0.2em] uppercase"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Filters
          {activeFilterCount > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-accent text-xs leading-none text-accent-foreground">
              {activeFilterCount}
              <span className="sr-only">{`, ${activeFilterCount} active`}</span>
            </span>
          )}
        </Button>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-xs tracking-[0.2em] text-muted-foreground uppercase">
            <span className="sr-only sm:not-sr-only">Sort by</span>
            <select
              value={sort}
              onChange={(event) => onSortChange(event.target.value as SortValue)}
              className="h-9 rounded-[3px] border border-border bg-background px-3 text-sm tracking-normal text-foreground normal-case focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <div role="group" aria-label="Grid density" className="hidden items-center gap-1 md:flex">
            {columnOptions.map(({ value, label, Icon }) => (
              <Button
                key={value}
                variant="ghost"
                size="icon"
                aria-label={label}
                aria-pressed={columns === value}
                onClick={() => onColumnsChange(value)}
                className={cn(
                  'size-9 text-muted-foreground',
                  columns === value && 'bg-muted text-foreground',
                )}
              >
                <Icon />
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
