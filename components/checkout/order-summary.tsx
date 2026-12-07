'use client'

import Image from 'next/image'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import type { CartItem } from '@/lib/cart'
import {
  calculateOrderTotals,
  type DeliveryMethod,
  formatCurrency,
  PROMO_CODE,
} from '@/lib/checkout'

type OrderSummaryProps = {
  items: CartItem[]
  subtotal: number
  deliveryMethod: DeliveryMethod
  appliedPromo: string | null
  onApplyPromo: (code: string) => void
  onRemovePromo: () => void
}

export function OrderSummary({
  items,
  subtotal,
  deliveryMethod,
  appliedPromo,
  onApplyPromo,
  onRemovePromo,
}: OrderSummaryProps) {
  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState<string | null>(null)

  const hasPromo = appliedPromo === PROMO_CODE
  const { discount, shipping, tax, total } = calculateOrderTotals(
    subtotal,
    deliveryMethod,
    hasPromo,
  )

  function handlePromoSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalized = promoInput.trim().toUpperCase()
    if (!normalized) {
      setPromoError('Please enter a promo code.')
      return
    }
    if (normalized !== PROMO_CODE) {
      setPromoError('That promo code is not valid.')
      return
    }
    setPromoError(null)
    setPromoInput('')
    onApplyPromo(PROMO_CODE)
  }

  return (
    <div className="flex flex-col gap-6">
      <ul className="divide-y divide-border">
        {items.map((item) => (
          <li
            key={`${item.productId}-${item.size}-${item.color}`}
            className="flex items-start gap-4 py-4 first:pt-0"
          >
            <div className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-muted">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-foreground">{item.name}</p>
              <p className="mt-1 text-xs tracking-[0.12em] text-muted-foreground uppercase">
                {item.size} / {item.color}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Qty {item.quantity}</p>
            </div>

            <p className="shrink-0 text-sm text-foreground tabular-nums">
              {formatCurrency(item.price * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <div className="border-t border-border pt-5">
        <form onSubmit={handlePromoSubmit} className="flex gap-2">
          <label htmlFor="promo-code" className="sr-only">
            Promo code
          </label>
          <input
            id="promo-code"
            type="text"
            value={promoInput}
            onChange={(event) => {
              setPromoInput(event.target.value)
              if (promoError) setPromoError(null)
            }}
            placeholder="Promo code"
            className="h-11 min-w-0 flex-1 rounded-none border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:outline-none"
          />
          <Button
            type="submit"
            variant="outline"
            className="h-11 shrink-0 rounded-none px-5 text-xs tracking-[0.2em] uppercase"
          >
            Apply
          </Button>
        </form>

        {promoError && (
          <p role="alert" className="mt-2 text-xs text-destructive">
            {promoError}
          </p>
        )}

        {hasPromo && (
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>Code {PROMO_CODE} applied (10% off)</span>
            <button
              type="button"
              onClick={onRemovePromo}
              className="underline underline-offset-4 transition-colors duration-300 ease-in-out hover:text-foreground"
            >
              Remove
            </button>
          </div>
        )}
      </div>

      <dl className="flex flex-col gap-3 border-t border-border pt-5 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="text-foreground tabular-nums">{formatCurrency(subtotal)}</dd>
        </div>

        {hasPromo && (
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">Discount ({PROMO_CODE})</dt>
            <dd className="text-foreground tabular-nums">-{formatCurrency(discount)}</dd>
          </div>
        )}

        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Shipping</dt>
          <dd className="text-foreground tabular-nums">
            {shipping === 0 ? 'Free' : formatCurrency(shipping)}
          </dd>
        </div>

        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Estimated tax (8%)</dt>
          <dd className="text-foreground tabular-nums">{formatCurrency(tax)}</dd>
        </div>

        <div className="mt-1 flex items-center justify-between border-t border-border pt-4">
          <dt className="text-xs tracking-[0.2em] text-foreground uppercase">Total</dt>
          <dd className="text-base text-foreground tabular-nums">{formatCurrency(total)}</dd>
        </div>
      </dl>
    </div>
  )
}
