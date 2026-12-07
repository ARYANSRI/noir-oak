'use client'

import { Search, ShoppingBag, User } from 'lucide-react'
import Link from 'next/link'

import { CartDrawer } from '@/components/cart-drawer'
import { MobileMenu } from '@/components/mobile-menu'
import { Button } from '@/components/ui/button'
import { useIsScrolled } from '@/hooks/use-is-scrolled'
import { getCartTotalQuantity, useCartStore } from '@/lib/cart'
import { primaryNavigation } from '@/lib/navigation'
import { cn } from '@/lib/utils'

const iconButtonClassName =
  'size-10 text-foreground transition-colors duration-300 ease-in-out hover:bg-muted'

const navLinkClassName =
  "relative py-1 text-sm tracking-[0.2em] text-foreground uppercase transition-colors duration-300 ease-in-out after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-in-out after:content-[''] hover:after:scale-x-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

export function SiteHeader({ cartCount = 0 }: { cartCount?: number }) {
  const isScrolled = useIsScrolled()
  const items = useCartStore((state) => state.items)
  const hasHydrated = useCartStore((state) => state.hasHydrated)
  const openCart = useCartStore((state) => state.openCart)
  const count = hasHydrated ? getCartTotalQuantity(items) : cartCount

  return (
    <>
      <header
      className={cn(
        'sticky top-0 z-40 w-full border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-in-out',
        isScrolled
          ? 'border-border bg-background/75 backdrop-blur-md'
          : 'border-transparent bg-background',
      )}
    >
      <div className="mx-auto grid h-16 w-full max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-4 md:h-20 md:px-10">
        <div className="flex items-center justify-start">
          <div className="md:hidden">
            <MobileMenu />
          </div>
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {primaryNavigation.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={navLinkClassName}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link
          href="/"
          className="font-serif text-xl tracking-[0.14em] text-foreground transition-opacity duration-300 ease-in-out hover:opacity-70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:text-2xl"
        >
          {'NOIR & OAK'}
        </Link>

        <div className="flex items-center justify-end gap-1 md:gap-2">
          <Button variant="ghost" size="icon" className={iconButtonClassName} aria-label="Search">
            <Search />
          </Button>
          <Button variant="ghost" size="icon" className={iconButtonClassName} aria-label="Account">
            <User />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={openCart}
            className={cn(iconButtonClassName, 'relative')}
            aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            <ShoppingBag />
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-sm leading-none text-accent-foreground"
            >
              {count}
            </span>
          </Button>
        </div>
      </div>
    </header>
    <CartDrawer />
  </>
  )
}
