'use client'

import { Minus, Plus } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { buttonVariants } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import {
  FREE_SHIPPING_THRESHOLD,
  getCartSubtotal,
  getCartTotalQuantity,
  useCartStore,
} from '@/lib/cart'
import { formatPrice } from '@/lib/shop'
import { cn } from '@/lib/utils'

export function CartDrawer() {
  const items = useCartStore((state) => state.items)
  const isOpen = useCartStore((state) => state.isOpen)
  const hasHydrated = useCartStore((state) => state.hasHydrated)
  const setIsOpen = useCartStore((state) => state.setIsOpen)
  const closeCart = useCartStore((state) => state.closeCart)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  const visibleItems = hasHydrated ? items : []
  const totalQuantity = getCartTotalQuantity(visibleItems)
  const subtotal = getCartSubtotal(visibleItems)
  const amountRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="right" className="w-full gap-0 p-0 shadow-none sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="font-serif text-2xl font-light text-foreground">
            Your Bag
          </SheetTitle>
          <SheetDescription>
            {`${totalQuantity} ${totalQuantity === 1 ? 'piece' : 'pieces'}`}
          </SheetDescription>
        </SheetHeader>

        {visibleItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <h2 className="font-serif text-3xl font-light text-foreground">Your bag is empty</h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Explore considered essentials in natural materials, made to be worn for years.
            </p>
            <Link
              href="/shop"
              onClick={closeCart}
              className={cn(
                buttonVariants(),
                'mt-6 h-11 rounded-none px-8 text-xs tracking-[0.2em] uppercase',
              )}
            >
              Shop now
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-border px-6 py-4">
              <p className="text-xs text-foreground">
                {amountRemaining > 0
                  ? `You're ${formatPrice(amountRemaining)} away from free shipping`
                  : "You've unlocked free shipping"}
              </p>
              <div
                role="progressbar"
                aria-valuenow={shippingProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Free shipping progress"
                className="mt-2.5 h-1 w-full overflow-hidden bg-muted"
              >
                <div
                  className="h-full bg-foreground transition-[width] duration-300 ease-in-out"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              <ul className="divide-y divide-border">
                {visibleItems.map((item) => (
                  <li
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex gap-4 py-5"
                  >
                    <Link
                      href={`/shop/${item.productId}`}
                      onClick={closeCart}
                      className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden bg-muted"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link
                            href={`/shop/${item.productId}`}
                            onClick={closeCart}
                            className="block truncate text-sm text-foreground transition-opacity duration-300 ease-in-out hover:opacity-70"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-xs tracking-[0.12em] text-muted-foreground uppercase">
                            {item.size} / {item.color}
                          </p>
                        </div>
                        <p className="shrink-0 text-sm text-foreground tabular-nums">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <div className="flex items-center border border-border">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.size,
                                item.color,
                                item.quantity - 1,
                              )
                            }
                            className="flex size-8 items-center justify-center text-foreground transition-colors duration-300 ease-in-out hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                          >
                            <Minus className="size-3.5" aria-hidden="true" />
                          </button>
                          <span
                            aria-live="polite"
                            className="w-8 text-center text-xs text-foreground tabular-nums"
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.size,
                                item.color,
                                item.quantity + 1,
                              )
                            }
                            className="flex size-8 items-center justify-center text-foreground transition-colors duration-300 ease-in-out hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.size, item.color)}
                          className="text-xs text-muted-foreground underline underline-offset-4 transition-colors duration-300 ease-in-out hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <SheetFooter className="gap-3 border-t border-border px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                  Subtotal
                </span>
                <span className="text-base text-foreground tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <Link
                href="/checkout"
                onClick={closeCart}
                className={cn(
                  buttonVariants(),
                  'h-12 w-full rounded-none text-xs tracking-[0.2em] uppercase',
                )}
              >
                Checkout
              </Link>

              <button
                type="button"
                onClick={closeCart}
                className="self-center py-1 text-xs tracking-[0.15em] text-muted-foreground uppercase underline-offset-4 transition-colors duration-300 ease-in-out hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                Continue shopping
              </button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
