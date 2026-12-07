import { Button } from '@/components/ui/button'

type LoadMoreProps = {
  shown: number
  total: number
  onLoadMore: () => void
}

export function LoadMore({ shown, total, onLoadMore }: LoadMoreProps) {
  const progress = Math.round((shown / total) * 100)
  const hasMore = shown < total

  return (
    <div className="mt-16 flex flex-col items-center gap-5 md:mt-20">
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {`Showing ${shown} of ${total}`}
      </p>
      <div
        role="progressbar"
        aria-label="Products shown"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={shown}
        className="h-px w-48 bg-border"
      >
        <div
          className="h-px bg-foreground transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      {hasMore && (
        <Button
          variant="outline"
          onClick={onLoadMore}
          className="h-12 min-w-56 text-xs tracking-[0.2em] uppercase"
        >
          Load more
        </Button>
      )}
    </div>
  )
}
