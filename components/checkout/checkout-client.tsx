'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import { OrderSummary } from '@/components/checkout/order-summary'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button, buttonVariants } from '@/components/ui/button'
import { FREE_SHIPPING_THRESHOLD, getCartSubtotal, useCartStore } from '@/lib/cart'
import {
  calculateOrderTotals,
  type CheckoutFormValues,
  checkoutSchema,
  EXPRESS_SHIPPING_FEE,
  formatCurrency,
  ORDER_STORAGE_KEY,
  type OrderSnapshot,
  PROMO_CODE,
  STANDARD_SHIPPING_FEE,
} from '@/lib/checkout'
import { cn } from '@/lib/utils'

const sectionTitleClassName = 'font-serif text-2xl font-light text-foreground'
const labelClassName = 'block text-xs tracking-[0.15em] text-foreground uppercase'
const inputClassName =
  'mt-2 h-11 w-full rounded-none border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors duration-300 ease-in-out focus-visible:border-foreground focus-visible:outline-none'
const errorClassName = 'mt-1.5 text-xs text-destructive'

export function CheckoutClient() {
  const router = useRouter()
  const items = useCartStore((state) => state.items)
  const hasHydrated = useCartStore((state) => state.hasHydrated)
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      email: '',
      firstName: '',
      lastName: '',
      address: '',
      apartment: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'United States',
      phone: '',
      deliveryMethod: 'standard',
      cardNumber: '',
      expiry: '',
      cvc: '',
      nameOnCard: '',
    },
  })

  const deliveryMethod = watch('deliveryMethod')
  const subtotal = getCartSubtotal(items)
  const { total } = calculateOrderTotals(
    subtotal,
    deliveryMethod,
    appliedPromo === PROMO_CODE,
  )

  if (!hasHydrated) {
    return (
      <div className="mx-auto w-full max-w-[1400px] px-4 py-16 md:px-10 md:py-24">
        <div className="h-8 w-40 bg-muted" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center justify-center px-4 py-28 text-center md:px-10 md:py-36">
        <h1 className="font-serif text-4xl font-light text-foreground md:text-5xl">
          Your bag is empty
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          Add considered pieces to your bag before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className={cn(
            buttonVariants(),
            'mt-8 h-11 rounded-none px-8 text-xs tracking-[0.2em] uppercase',
          )}
        >
          Shop now
        </Link>
      </div>
    )
  }

  const standardShippingLabel =
    subtotal >= FREE_SHIPPING_THRESHOLD ? 'Free' : formatCurrency(STANDARD_SHIPPING_FEE)

  function onSubmit(data: CheckoutFormValues) {
    const totals = calculateOrderTotals(
      subtotal,
      data.deliveryMethod,
      appliedPromo === PROMO_CODE,
    )
    const snapshot: OrderSnapshot = {
      email: data.email,
      items,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      tax: totals.tax,
      total: totals.total,
      promoCode: appliedPromo,
    }
    try {
      sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(snapshot))
    } catch {
      // Ignore storage quota errors
    }
    router.push('/order-confirmed')
  }

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 pt-8 pb-24 md:px-10 md:pt-12 md:pb-32">
      <h1 className="font-serif text-3xl font-light text-foreground md:text-4xl">Checkout</h1>

      <div className="mt-6 lg:hidden">
        <Accordion className="border-y border-border">
          <AccordionItem value="summary" className="border-border">
            <AccordionTrigger className="py-4 text-xs tracking-[0.2em] text-foreground uppercase hover:no-underline">
              <span className="flex flex-1 items-center justify-between pr-3">
                <span>Order Summary</span>
                <span className="font-sans text-sm tracking-normal normal-case tabular-nums">
                  {formatCurrency(total)}
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="pt-2 pb-6">
              <OrderSummary
                items={items}
                subtotal={subtotal}
                deliveryMethod={deliveryMethod}
                appliedPromo={appliedPromo}
                onApplyPromo={setAppliedPromo}
                onRemovePromo={() => setAppliedPromo(null)}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <div className="mt-8 grid gap-12 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:gap-16">
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-10">
          <section aria-labelledby="checkout-contact">
            <h2 id="checkout-contact" className={sectionTitleClassName}>
              Contact
            </h2>
            <div className="mt-5">
              <label htmlFor="email" className={labelClassName}>
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                {...register('email')}
                placeholder="you@example.com"
                className={inputClassName}
              />
              {errors.email && (
                <p role="alert" className={errorClassName}>
                  {errors.email.message}
                </p>
              )}
            </div>
          </section>

          <section aria-labelledby="checkout-shipping" className="border-t border-border pt-10">
            <h2 id="checkout-shipping" className={sectionTitleClassName}>
              Shipping Address
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className={labelClassName}>
                  First name
                </label>
                <input
                  id="firstName"
                  type="text"
                  autoComplete="given-name"
                  aria-invalid={Boolean(errors.firstName)}
                  {...register('firstName')}
                  className={inputClassName}
                />
                {errors.firstName && (
                  <p role="alert" className={errorClassName}>
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="lastName" className={labelClassName}>
                  Last name
                </label>
                <input
                  id="lastName"
                  type="text"
                  autoComplete="family-name"
                  aria-invalid={Boolean(errors.lastName)}
                  {...register('lastName')}
                  className={inputClassName}
                />
                {errors.lastName && (
                  <p role="alert" className={errorClassName}>
                    {errors.lastName.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="address" className={labelClassName}>
                  Address
                </label>
                <input
                  id="address"
                  type="text"
                  autoComplete="street-address"
                  aria-invalid={Boolean(errors.address)}
                  {...register('address')}
                  className={inputClassName}
                />
                {errors.address && (
                  <p role="alert" className={errorClassName}>
                    {errors.address.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="apartment" className={labelClassName}>
                  Apartment, suite, etc. (optional)
                </label>
                <input
                  id="apartment"
                  type="text"
                  autoComplete="address-line2"
                  {...register('apartment')}
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="city" className={labelClassName}>
                  City
                </label>
                <input
                  id="city"
                  type="text"
                  autoComplete="address-level2"
                  aria-invalid={Boolean(errors.city)}
                  {...register('city')}
                  className={inputClassName}
                />
                {errors.city && (
                  <p role="alert" className={errorClassName}>
                    {errors.city.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="state" className={labelClassName}>
                  State / Region
                </label>
                <input
                  id="state"
                  type="text"
                  autoComplete="address-level1"
                  aria-invalid={Boolean(errors.state)}
                  {...register('state')}
                  className={inputClassName}
                />
                {errors.state && (
                  <p role="alert" className={errorClassName}>
                    {errors.state.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="postalCode" className={labelClassName}>
                  Postal code
                </label>
                <input
                  id="postalCode"
                  type="text"
                  autoComplete="postal-code"
                  aria-invalid={Boolean(errors.postalCode)}
                  {...register('postalCode')}
                  className={inputClassName}
                />
                {errors.postalCode && (
                  <p role="alert" className={errorClassName}>
                    {errors.postalCode.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="country" className={labelClassName}>
                  Country
                </label>
                <input
                  id="country"
                  type="text"
                  autoComplete="country-name"
                  aria-invalid={Boolean(errors.country)}
                  {...register('country')}
                  className={inputClassName}
                />
                {errors.country && (
                  <p role="alert" className={errorClassName}>
                    {errors.country.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="phone" className={labelClassName}>
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  {...register('phone')}
                  className={inputClassName}
                />
                {errors.phone && (
                  <p role="alert" className={errorClassName}>
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          <fieldset className="border-t border-border pt-10">
            <legend className={sectionTitleClassName}>Delivery Method</legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <label
                className={cn(
                  'flex cursor-pointer items-start justify-between gap-4 border p-4 transition-colors duration-300 ease-in-out',
                  deliveryMethod === 'standard'
                    ? 'border-foreground bg-muted/40'
                    : 'border-border hover:border-foreground',
                )}
              >
                <span className="flex items-start gap-3">
                  <input
                    type="radio"
                    value="standard"
                    {...register('deliveryMethod')}
                    className="mt-0.5 size-4 accent-foreground"
                  />
                  <span>
                    <span className="block text-sm text-foreground">Standard</span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      5–7 business days · Free over {formatCurrency(FREE_SHIPPING_THRESHOLD)}
                    </span>
                  </span>
                </span>
                <span className="shrink-0 text-sm text-foreground tabular-nums">
                  {standardShippingLabel}
                </span>
              </label>

              <label
                className={cn(
                  'flex cursor-pointer items-start justify-between gap-4 border p-4 transition-colors duration-300 ease-in-out',
                  deliveryMethod === 'express'
                    ? 'border-foreground bg-muted/40'
                    : 'border-border hover:border-foreground',
                )}
              >
                <span className="flex items-start gap-3">
                  <input
                    type="radio"
                    value="express"
                    {...register('deliveryMethod')}
                    className="mt-0.5 size-4 accent-foreground"
                  />
                  <span>
                    <span className="block text-sm text-foreground">Express</span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      2–3 business days
                    </span>
                  </span>
                </span>
                <span className="shrink-0 text-sm text-foreground tabular-nums">
                  {formatCurrency(EXPRESS_SHIPPING_FEE)}
                </span>
              </label>
            </div>
          </fieldset>

          <section aria-labelledby="checkout-payment" className="border-t border-border pt-10">
            <h2 id="checkout-payment" className={sectionTitleClassName}>
              Payment
            </h2>
            <p className="mt-2 text-xs text-muted-foreground">
              Demo payment form — no real card transaction is processed.
            </p>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="cardNumber" className={labelClassName}>
                  Card number
                </label>
                <input
                  id="cardNumber"
                  type="text"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="1234 5678 9012 3456"
                  aria-invalid={Boolean(errors.cardNumber)}
                  {...register('cardNumber')}
                  className={inputClassName}
                />
                {errors.cardNumber && (
                  <p role="alert" className={errorClassName}>
                    {errors.cardNumber.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="expiry" className={labelClassName}>
                  Expiry
                </label>
                <input
                  id="expiry"
                  type="text"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  aria-invalid={Boolean(errors.expiry)}
                  {...register('expiry')}
                  className={inputClassName}
                />
                {errors.expiry && (
                  <p role="alert" className={errorClassName}>
                    {errors.expiry.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="cvc" className={labelClassName}>
                  CVC
                </label>
                <input
                  id="cvc"
                  type="text"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="123"
                  aria-invalid={Boolean(errors.cvc)}
                  {...register('cvc')}
                  className={inputClassName}
                />
                {errors.cvc && (
                  <p role="alert" className={errorClassName}>
                    {errors.cvc.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="nameOnCard" className={labelClassName}>
                  Name on card
                </label>
                <input
                  id="nameOnCard"
                  type="text"
                  autoComplete="cc-name"
                  aria-invalid={Boolean(errors.nameOnCard)}
                  {...register('nameOnCard')}
                  className={inputClassName}
                />
                {errors.nameOnCard && (
                  <p role="alert" className={errorClassName}>
                    {errors.nameOnCard.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-12 w-full rounded-none text-xs tracking-[0.2em] uppercase"
          >
            Place Order
          </Button>
        </form>

        <aside
          aria-label="Order summary"
          className="hidden border border-border p-6 lg:sticky lg:top-24 lg:block"
        >
          <h2 className="mb-6 font-serif text-2xl font-light text-foreground">Order Summary</h2>
          <OrderSummary
            items={items}
            subtotal={subtotal}
            deliveryMethod={deliveryMethod}
            appliedPromo={appliedPromo}
            onApplyPromo={setAppliedPromo}
            onRemovePromo={() => setAppliedPromo(null)}
          />
        </aside>
      </div>
    </div>
  )
}
