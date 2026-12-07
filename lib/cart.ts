'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import type { ColorName, Size } from '@/lib/products'

export const FREE_SHIPPING_THRESHOLD = 150

export type CartItem = {
  productId: string
  name: string
  image: string
  price: number
  size: Size
  color: ColorName
  quantity: number
}

type CartState = {
  items: CartItem[]
  isOpen: boolean
  hasHydrated: boolean
  addItem: (item: CartItem) => void
  removeItem: (productId: string, size: Size, color: ColorName) => void
  updateQuantity: (productId: string, size: Size, color: ColorName, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  setIsOpen: (open: boolean) => void
  setHasHydrated: (hydrated: boolean) => void
}

function isSameVariant(
  item: CartItem,
  productId: string,
  size: Size,
  color: ColorName,
) {
  return item.productId === productId && item.size === size && item.color === color
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      hasHydrated: false,
      addItem: (newItem) =>
        set((state) => {
          const existingIndex = state.items.findIndex((item) =>
            isSameVariant(item, newItem.productId, newItem.size, newItem.color),
          )

          if (existingIndex === -1) {
            return { items: [...state.items, newItem] }
          }

          return {
            items: state.items.map((item, index) =>
              index === existingIndex
                ? { ...item, quantity: item.quantity + newItem.quantity }
                : item,
            ),
          }
        }),
      removeItem: (productId, size, color) =>
        set((state) => ({
          items: state.items.filter((item) => !isSameVariant(item, productId, size, color)),
        })),
      updateQuantity: (productId, size, color, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((item) => !isSameVariant(item, productId, size, color)),
            }
          }

          return {
            items: state.items.map((item) =>
              isSameVariant(item, productId, size, color) ? { ...item, quantity } : item,
            ),
          }
        }),
      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      setIsOpen: (open) => set({ isOpen: open }),
      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),
    }),
    {
      name: 'noir-oak-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    },
  ),
)

export function getCartTotalQuantity(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0)
}

export function getCartSubtotal(items: CartItem[]) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0)
}
