import Image from 'next/image'
import Link from 'next/link'

import { unsplashImageUrl } from '@/lib/unsplash'

const categories = [
  { name: 'Women', href: '#women', photoId: 'photo-1539109136881-3be0616acf4b' },
  { name: 'Men', href: '#men', photoId: 'photo-1576566588028-4147f3842f27' },
  { name: 'Accessories', href: '#accessories', photoId: 'photo-1483985988355-763728e1935b' },
]

export function FeaturedCategories() {
  return (
    <section
      id="collections"
      aria-label="Featured categories"
      className="mx-auto w-full max-w-[1400px] px-6 py-20 md:px-10 md:py-32"
    >
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {categories.map((category) => (
          <li key={category.name}>
            <Link
              href={category.href}
              className="group relative block aspect-[4/5] overflow-hidden rounded-[3px] bg-muted md:aspect-[3/4]"
            >
              <Image
                src={unsplashImageUrl(category.photoId, 1200)}
                alt={`${category.name} collection`}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-foreground/25 transition-colors duration-300 ease-in-out group-hover:bg-foreground/35"
              />
              <span className="absolute bottom-6 left-6 text-xs font-medium tracking-[0.3em] text-background uppercase">
                {category.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
