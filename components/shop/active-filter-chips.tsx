import { X } from 'lucide-react'

export type FilterChip = {
  id: string
  label: string
  onRemove: () => void
}

type ActiveFilterChipsProps = {
  chips: FilterChip[]
  onClearAll: () => void
}

export function ActiveFilterChips({ chips, onClearAll }: ActiveFilterChipsProps) {
  if (chips.length === 0) return null

  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
      <ul aria-label="Active filters" className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <li key={chip.id}>
            <button
              type="button"
              onClick={chip.onRemove}
              aria-label={`Remove filter ${chip.label}`}
              className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs tracking-[0.12em] text-foreground uppercase transition-colors duration-300 ease-in-out hover:border-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {chip.label}
              <X className="size-3" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onClearAll}
        className="text-xs tracking-[0.2em] text-muted-foreground uppercase underline-offset-4 transition-colors duration-300 ease-in-out hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        Clear all
      </button>
    </div>
  )
}
