'use client'

import { Menu } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { primaryNavigation } from '@/lib/navigation'

export function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="size-10 text-foreground transition-colors duration-300 ease-in-out hover:bg-muted"
            aria-label="Open menu"
          />
        }
      >
        <Menu />
      </SheetTrigger>

      <SheetContent side="left" className="w-full max-w-sm gap-0 p-0 shadow-none">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="font-serif text-xl tracking-[0.14em]">{'NOIR & OAK'}</SheetTitle>
        </SheetHeader>

        <nav aria-label="Mobile" className="flex-1 px-6 py-4">
          <ul className="flex flex-col">
            {primaryNavigation.map((item) => (
              <li key={item.label} className="border-b border-border">
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href={item.href}
                      className="block py-4 font-serif text-4xl tracking-tight text-foreground transition-colors duration-300 ease-in-out hover:text-muted-foreground"
                    />
                  }
                >
                  {item.label}
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-border px-6 py-6">
          <SheetClose
            nativeButton={false}
            render={
              <Link
                href="/shop"
                className="text-sm tracking-[0.2em] text-foreground uppercase transition-colors duration-300 ease-in-out hover:text-muted-foreground"
              />
            }
          >
            Account
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  )
}
