'use client'

import { Heart, Minus, Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { useCartStore } from '@/lib/cart'
import { COLOR_HEX, type ColorName, type Product, type Size } from '@/lib/products'
import { formatPrice } from '@/lib/shop'
import { unsplashImageUrl } from '@/lib/unsplash'
import { cn } from '@/lib/utils'

const STANDARD_SIZES: Size[] = ['XS', 'S', 'M', 'L', 'XL']
const MAX_QUANTITY = 10
const TOAST_DURATION_MS = 2600
const legendClassName = 'text-xs tracking-[0.2em] text-foreground uppercase'

type ProductPurchaseProps = {
  product: Product
}

export function ProductPurchase({ product }: ProductPurchaseProps) {
  const sizeOptions: Size[] = product.sizes.includes('One size') ? ['One size'] : STANDARD_SIZES
  const [selectedSize, setSelectedSize] = useState<Size>(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState<ColorName>(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [hasPassedMainButton, setHasPassedMainButton] = useState(false)
  const mainButtonRef = useRef<HTMLButtonElement>(null)
  const addItem = useCartStore((state) => state.addItem)
  const openCart = useCartStore((state) => state.openCart)

  useEffect(() => {
    const button = mainButtonRef.current
    if (!button) return

    const observer = new IntersectionObserver(([entry]) => {
      setHasPassedMainButton(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    observer.observe(button)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!toastMessage) return
    const timeout = window.setTimeout(() => setToastMessage(null), TOAST_DURATION_MS)
    return () => window.clearTimeout(timeout)
  }, [toastMessage])

  function handleAddToBag() {
    addItem({
      productId: product.id,
      name: product.name,
      image: unsplashImageUrl(product.photoId, 800),
      price: product.price,
      size: selectedSize,
      color: selectedColor,
      quantity,
    })
    openCart()
  }

  return (
    <>
      <fieldset className="mt-8">
        <legend className={legendClassName}>Color: {selectedColor}</legend>
        <div className="mt-3 flex gap-3">
          {product.colors.map((color) => (
            <button
              key={color}
              type="button"
              aria-label={color}
              aria-pressed={color === selectedColor}
              onClick={() => setSelectedColor(color)}
              style={{ backgroundColor: COLOR_HEX[color] }}
              className={cn(
                'size-8 rounded-full border border-border transition-shadow duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                color === selectedColor && 'ring-2 ring-foreground ring-offset-2 ring-offset-background',
              )}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className={legendClassName}>Size: {selectedSize}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {sizeOptions.map((size) => {
            const isAvailable = product.sizes.includes(size)
            const isSelected = size === selectedSize

            return (
              <button
                key={size}
                type="button"
                disabled={!isAvailable}
                aria-pressed={isSelected}
                aria-label={isAvailable ? size : `${size}, sold out`}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  'flex h-11 min-w-11 items-center justify-center border px-3 text-xs tracking-[0.12em] uppercase transition-colors duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                  isSelected
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border text-foreground hover:border-foreground',
                  !isAvailable &&
                    'cursor-not-allowed border-border text-muted-foreground line-through hover:border-border',
                )}
              >
                {size}
              </button>
            )
          })}
        </div>
        <button
          type="button"
          aria-expanded={isSizeGuideOpen}
          aria-controls="size-guide"
          onClick={() => setIsSizeGuideOpen((isOpen) => !isOpen)}
          className="mt-3 text-xs tracking-[0.15em] text-foreground uppercase underline underline-offset-4 transition-opacity duration-300 ease-in-out hover:opacity-70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Size guide
        </button>
        {isSizeGuideOpen && (
          <p id="size-guide" className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {'Measure yourself, then choose the matching size. Between sizes, choose the larger one for a relaxed fit.'}
          </p>
        )}
      </fieldset>

      <div className="mt-8 flex items-center justify-between">
        <span className={legendClassName}>Quantity</span>
        <div className="flex items-center border border-border">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            className="flex size-11 items-center justify-center text-foreground transition-colors duration-300 ease-in-out hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:text-muted-foreground disabled:hover:bg-transparent"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span aria-live="polite" className="w-10 text-center text-sm text-foreground tabular-nums">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={quantity >= MAX_QUANTITY}
            onClick={() => setQuantity((current) => Math.min(MAX_QUANTITY, current + 1))}
            className="flex size-11 items-center justify-center text-foreground transition-colors duration-300 ease-in-out hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:text-muted-foreground disabled:hover:bg-transparent"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Button
        ref={mainButtonRef}
        type="button"
        disabled={!product.inStock}
        onClick={handleAddToBag}
        className="mt-6 h-12 w-full rounded-none text-xs tracking-[0.2em] uppercase"
      >
        {product.inStock ? 'Add to Bag' : 'Sold Out'}
      </Button>

      <Button
        type="button"
        variant="outline"
        aria-pressed={isWishlisted}
        onClick={() => setIsWishlisted((current) => !current)}
        className="mt-3 h-11 w-full rounded-none text-xs tracking-[0.2em] uppercase"
      >
        <Heart className="size-4" aria-hidden="true" fill={isWishlisted ? 'currentColor' : 'none'} />
        {isWishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}
      </Button>

      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 md:bottom-8">
        {toastMessage && (
          <p className="bg-foreground px-5 py-3 text-xs tracking-[0.15em] text-background uppercase">
            {toastMessage}
          </p>
        )}
      </div>

      <div
        inert={!hasPassedMainButton}
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 ease-out md:hidden',
          hasPassedMainButton ? 'translate-y-0' : 'translate-y-full',
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-sm text-foreground">{product.name}</p>
            <p className="text-sm text-muted-foreground">{formatPrice(product.price)}</p>
          </div>
          <Button
            type="button"
            disabled={!product.inStock}
            onClick={handleAddToBag}
            className="h-11 shrink-0 rounded-none px-6 text-xs tracking-[0.2em] uppercase"
          >
            {product.inStock ? 'Add to Bag' : 'Sold Out'}
          </Button>
        </div>
      </div>
    </>
  )
}
