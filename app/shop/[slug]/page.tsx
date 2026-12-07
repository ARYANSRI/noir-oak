import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { AnnouncementBar } from '@/components/announcement-bar'
import { ProductDetailsAccordion } from '@/components/product/product-details-accordion'
import { ProductGallery } from '@/components/product/product-gallery'
import { ProductPurchase } from '@/components/product/product-purchase'
import { RelatedProducts } from '@/components/product/related-products'
import { TrustRow } from '@/components/product/trust-row'
import { Reveal } from '@/components/reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getProductBySlug, getProductDetail, getRelatedProducts } from '@/lib/product-details'
import { products } from '@/lib/products'
import { formatPrice } from '@/lib/shop'

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

const breadcrumbLinkClassName =
  'transition-colors duration-300 ease-in-out hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    return { title: 'Product not found | NOIR & OAK' }
  }

  return {
    title: `${product.name} | NOIR & OAK`,
    description: getProductDetail(product.id).description,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const detail = getProductDetail(product.id)
  const relatedProducts = getRelatedProducts(product)

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <SiteHeader cartCount={0} />
      <main id="main" className="mx-auto w-full max-w-[1400px] px-4 pb-28 md:px-10 md:pb-32">
        <nav aria-label="Breadcrumb" className="pt-6 md:pt-8">
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase">
            <li>
              <Link href="/" className={breadcrumbLinkClassName}>
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/shop" className={breadcrumbLinkClassName}>
                Shop
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-16">
          <ProductGallery
            key={product.id}
            productName={product.name}
            photoIds={[product.photoId, product.hoverPhotoId]}
          />

          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <p className="text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase">
                {product.category}
              </p>
              <h1 className="mt-3 font-serif text-4xl leading-tight text-balance text-foreground md:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-base text-foreground">{formatPrice(product.price)}</p>
              <p className="mt-6 max-w-prose text-pretty leading-relaxed text-muted-foreground">
                {detail.description}
              </p>
            </Reveal>

            <ProductPurchase key={product.id} product={product} />

            <Reveal className="mt-10">
              <ProductDetailsAccordion detail={detail} />
            </Reveal>

            <Reveal className="mt-10">
              <TrustRow />
            </Reveal>
          </div>
        </div>

        <section aria-labelledby="complete-the-look" className="mt-24 border-t border-border pt-16 md:mt-32">
          <Reveal>
            <h2 id="complete-the-look" className="font-serif text-3xl text-foreground md:text-4xl">
              Complete the Look
            </h2>
            <RelatedProducts products={relatedProducts} />
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
