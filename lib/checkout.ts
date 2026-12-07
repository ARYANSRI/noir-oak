import { z } from 'zod'

import { type CartItem, FREE_SHIPPING_THRESHOLD } from '@/lib/cart'

export const ORDER_STORAGE_KEY = 'noir-oak-last-order'

export type OrderSnapshot = {
  orderNumber?: string
  email: string
  items: CartItem[]
  subtotal: number
  discount: number
  shipping: number
  tax: number
  total: number
  promoCode: string | null
}

export const STANDARD_SHIPPING_FEE = 10
export const EXPRESS_SHIPPING_FEE = 15
export const TAX_RATE = 0.08
export const PROMO_CODE = 'NOIR10'
export const PROMO_DISCOUNT_RATE = 0.1

export const checkoutSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.'),
  firstName: z.string().trim().min(1, 'Please enter your first name.'),
  lastName: z.string().trim().min(1, 'Please enter your last name.'),
  address: z.string().trim().min(1, 'Please enter your street address.'),
  apartment: z.string().trim().optional(),
  city: z.string().trim().min(1, 'Please enter your city.'),
  state: z.string().trim().min(1, 'Please enter your state or region.'),
  postalCode: z.string().trim().min(1, 'Please enter your postal code.'),
  country: z.string().trim().min(1, 'Please enter your country.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Please enter your phone number.')
    .min(7, 'Please enter a valid phone number.'),
  deliveryMethod: z.enum(['standard', 'express']),
  cardNumber: z
    .string()
    .trim()
    .min(1, 'Please enter your card number.')
    .refine((value) => {
      const digits = value.replace(/\s+/g, '')
      return /^\d{13,19}$/.test(digits)
    }, 'Please enter a valid card number.'),
  expiry: z
    .string()
    .trim()
    .min(1, 'Please enter the expiry date.')
    .regex(/^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/, 'Use MM/YY format.'),
  cvc: z
    .string()
    .trim()
    .min(1, 'Please enter the CVC.')
    .regex(/^\d{3,4}$/, 'Enter a 3- or 4-digit CVC.'),
  nameOnCard: z.string().trim().min(1, 'Please enter the name on your card.'),
})

export type CheckoutFormValues = z.infer<typeof checkoutSchema>

export type DeliveryMethod = CheckoutFormValues['deliveryMethod']

export function calculateOrderTotals(
  subtotal: number,
  deliveryMethod: DeliveryMethod,
  hasPromo: boolean,
) {
  const discount = hasPromo ? subtotal * PROMO_DISCOUNT_RATE : 0
  const discountedSubtotal = Math.max(0, subtotal - discount)
  const shipping =
    deliveryMethod === 'express'
      ? EXPRESS_SHIPPING_FEE
      : subtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE
  const tax = discountedSubtotal * TAX_RATE
  const total = discountedSubtotal + shipping + tax

  return {
    subtotal,
    discount,
    shipping,
    tax,
    total,
  }
}

export function formatCurrency(amount: number) {
  return `$${amount.toFixed(2)}`
}
