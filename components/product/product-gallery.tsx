'use client'

import Image from 'next/image'
import { type UIEvent, useRef, useState } from 'react'

import { unsplashImageUrl } from '@/lib/unsplash'
import { cn } from '@/lib/utils'

type ProductGalleryProps = {
  productName: string
  photoIds: string[]
}

export function ProductGallery({ productName, photoIds }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)

  function handleCarouselScroll(event: UIEvent<HTMLDivElement>) {
    const { scrollLeft, clientWidth } = event.currentTarget
    setActiveIndex(Math.round(scrollLeft / clientWidth))
  }

  function scrollToSlide(index: number) {
    const carousel = carouselRef.current
    if (!carousel) return
    carousel.scrollTo({ left: index * carousel.clientWidth, behavior: 'smooth' })
  }

  return (
    <div>
      <div className="hidden md:grid md:grid-cols-[5.5rem_1fr] md:gap-4">
        <div role="group" aria-label="Product images" className="flex flex-col gap-3">
          {photoIds.map((photoId, index) => (
            <button
              key={photoId}
              type="button"
              aria-label={`Show image ${index + 1}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'relative aspect-[4/5] overflow-hidden rounded-[3px] bg-muted transition-opacity duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                index === activeIndex ? 'ring-1 ring-foreground' : 'opacity-60 hover:opacity-100',
              )}
            >
              <Image
                src={unsplashImageUrl(photoId, 200)}
                alt={`${productName} thumbnail ${index + 1}`}
                fill
                sizes="88px"
                className="object-cover"
              />
            </button>
          ))}
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-muted">
          {!isLoaded && (
            <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-muted" />
          )}
          {photoIds.map((photoId, index) => (
            <Image
              key={photoId}
              src={unsplashImageUrl(photoId, 1000)}
              alt={`${productName}, view ${index + 1}`}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 45vw, 60vw"
              onLoad={index === 0 ? () => setIsLoaded(true) : undefined}
              className={cn(
                'object-cover transition-opacity duration-500 ease-in-out',
                index === activeIndex ? 'opacity-100' : 'opacity-0',
              )}
            />
          ))}
        </div>
      </div>

      <div className="md:hidden">
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {photoIds.map((photoId, index) => (
            <div
              key={photoId}
              className="relative aspect-[4/5] w-full shrink-0 snap-start overflow-hidden rounded-[3px] bg-muted"
            >
              <Image
                src={unsplashImageUrl(photoId, 1000)}
                alt={`${productName}, view ${index + 1}`}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-1">
          {photoIds.map((photoId, index) => (
            <button
              key={photoId}
              type="button"
              aria-label={`Show image ${index + 1}`}
              aria-current={index === activeIndex}
              onClick={() => scrollToSlide(index)}
              className="flex size-8 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'block size-1.5 rounded-full transition-colors duration-300 ease-in-out',
                  index === activeIndex ? 'bg-foreground' : 'bg-border',
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
