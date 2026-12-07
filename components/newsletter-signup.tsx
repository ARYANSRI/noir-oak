'use client'

import { ArrowRight } from 'lucide-react'
import { type FormEvent, useEffect, useId, useState } from 'react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TOAST_DURATION_MS = 2600

export function NewsletterSignup() {
  const emailInputId = useId()
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!toastMessage) return
    const timeout = window.setTimeout(() => setToastMessage(null), TOAST_DURATION_MS)
    return () => window.clearTimeout(timeout)
  }, [toastMessage])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = email.trim()

    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }

    setError(null)
    setEmail('')
    setToastMessage("You're on the list")
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-t border-border"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center px-6 py-24 text-center md:px-10 md:py-32">
        <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Newsletter</p>
        <h2
          id="newsletter-heading"
          className="mt-6 font-serif text-[clamp(2.5rem,4.5vw,4rem)] leading-none font-light tracking-[-0.03em] text-balance text-foreground"
        >
          Letters from the Atelier
        </h2>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-12 flex w-full max-w-md items-center gap-4 border-b border-foreground/40 pb-3 transition-colors duration-300 focus-within:border-foreground"
        >
          <label htmlFor={emailInputId} className="sr-only">
            Email address
          </label>
          <input
            id={emailInputId}
            type="email"
            name="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (error) setError(null)
            }}
            aria-invalid={Boolean(error)}
            autoComplete="email"
            placeholder="Email address"
            className="min-w-0 flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Subscribe"
            className="flex size-10 shrink-0 items-center justify-center rounded-[3px] text-foreground transition-colors duration-300 ease-in-out hover:text-muted-foreground"
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </form>

        {error && (
          <p role="alert" className="mt-3 text-xs text-destructive">
            {error}
          </p>
        )}
      </div>

      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-8 z-50 flex justify-center px-4"
      >
        {toastMessage && (
          <p className="bg-foreground px-5 py-3 text-xs tracking-[0.15em] text-background uppercase">
            {toastMessage}
          </p>
        )}
      </div>
    </section>
  )
}
