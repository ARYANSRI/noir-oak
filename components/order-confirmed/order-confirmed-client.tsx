'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import { buttonVariants } from '@/components/ui/button'
import { useCartStore } from '@/lib/cart'
import { formatCurrency, ORDER_STORAGE_KEY, type OrderSnapshot } from '@/lib/checkout'
import { cn } from '@/lib/utils'

function generateOrderNumber() {
  return `NO-${Math.floor(10000 + Math.random() * 90000)}`
}

export function OrderConfirmedClient() {
  const router = useRouter()
  const clearCart = useCartStore((state) => state.clearCart)
  const [order, setOrder] = useState<(OrderSnapshot & { orderNumber: string }) | null>(null)

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(ORDER_STORAGE_KEY)
      if (!raw) {
        router.replace('/shop')
        return
      }

      const parsed = JSON.parse(raw) as OrderSnapshot
      if (!parsed || !Array.isArray(parsed.items) || parsed.items.length === 0) {
        router.replace('/shop')
        return
      }

      const orderNumber = parsed.orderNumber ?? generateOrderNumber()
      const resolvedOrder = { ...parsed, orderNumber }

      if (!parsed.orderNumber) {
        sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(resolvedOrder))
      }

      setOrder(resolvedOrder)
      clearCart()
    } catch {
      router.replace('/shop')
    }
  }, [clearCart, router])

  if (!order) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-24 md:px-10 md:py-32">
        <div className="h-6 w-36 bg-muted" />
        <div className="mt-4 h-12 w-56 bg-muted" />
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pt-12 pb-24 md:px-10 md:pt-20 md:pb-32">
      <p className="text-xs tracking-[0.25em] text-muted-foreground uppercase">Order Confirmed</p>
      <h1 className="mt-3 font-serif text-4xl font-light text-foreground md:text-5xl">
        Thank you.
      </h1>
      <p className="mt-4 text-sm text-foreground">
        Order <span className="tabular-nums">{order.orderNumber}</span>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        A confirmation email has been sent to {order.email}
      </p>

      <section
        aria-label="Order summary"
        className="mt-10 border border-border p-6 md:p-8"
      >
        <h2 className="font-serif text-2xl font-light text-foreground">Order Summary</h2>

        <ul className="mt-6 divide-y divide-border">
          {order.items.map((item) => (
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

        <dl className="mt-2 flex flex-col gap-3 border-t border-border pt-5 text-sm">
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="text-foreground tabular-nums">{formatCurrency(order.subtotal)}</dd>
          </div>

          {order.discount > 0 && order.promoCode && (
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Discount ({order.promoCode})</dt>
              <dd className="text-foreground tabular-nums">-{formatCurrency(order.discount)}</dd>
            </div>
          )}

          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">Shipping</dt>
            <dd className="text-foreground tabular-nums">
              {order.shipping === 0 ? 'Free' : formatCurrency(order.shipping)}
            </dd>
          </div>

          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">Estimated tax (8%)</dt>
            <dd className="text-foreground tabular-nums">{formatCurrency(order.tax)}</dd>
          </div>

          <div className="mt-1 flex items-center justify-between border-t border-border pt-4">
            <dt className="text-xs tracking-[0.2em] text-foreground uppercase">Total</dt>
            <dd className="text-base text-foreground tabular-nums">
              {formatCurrency(order.total)}
            </dd>
          </div>
        </dl>
      </section>

      <div className="mt-8">
        <Link
          href="/shop"
          className={cn(
            buttonVariants(),
            'h-12 w-full rounded-none px-8 text-xs tracking-[0.2em] uppercase sm:w-auto',
          )}
        >
          Continue shopping
        </Link>
      </div>
    </div>
  )
}
