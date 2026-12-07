import { type Product, products } from '@/lib/products'

export type ProductDetail = {
  description: string
  materials: string
}

const productDetails: Record<Product['id'], ProductDetail> = {
  'linen-column-dress': {
    description: 'A column silhouette in breathable linen, with a relaxed drape from shoulder to hem.',
    materials: 'Washed linen with mother-of-pearl buttons.',
  },
  'floral-wrap-dress': {
    description: 'A wrap cut in soft viscose with a small-scale floral print that moves with you.',
    materials: 'Viscose with a lined bodice.',
  },
  'belted-wool-coat': {
    description: 'A long wrap coat in brushed wool with a self-tie belt and clean, structured shoulders.',
    materials: 'Brushed wool blend with horn buttons.',
  },
  'open-weave-poncho': {
    description: 'An open-weave poncho with a fringed hem, easy to layer over everything.',
    materials: 'Cotton with hand-finished fringe.',
  },
  'ribbed-knit-crewneck': {
    description: 'A fine ribbed knit crewneck with a close fit and a soft, slightly textured hand.',
    materials: '100% cotton rib knit.',
  },
  'leather-driving-gloves': {
    description: 'Unlined leather driving gloves with a supple grip and a perforated back.',
    materials: 'Full-grain lambskin.',
  },
  'oxford-leather-derby': {
    description: 'A derby shoe in polished calf leather with a stitched apron and a rubber-backed sole.',
    materials: 'Calf leather upper with a leather and rubber sole.',
  },
  'tailored-linen-trouser': {
    description: 'A tailored trouser in crisp linen with a high rise and a straight, easy leg.',
    materials: 'Linen with a cotton waistband lining.',
  },
  'pleated-midi-skirt': {
    description: 'A midi skirt with fine knife pleats that hold their shape through the day.',
    materials: 'Polyester crepe.',
  },
  'heavyweight-crewneck': {
    description: 'A heavyweight cotton crewneck with a boxy cut and a reinforced collar.',
    materials: '100% heavyweight cotton jersey.',
  },
  'cashmere-scarf': {
    description: 'A generous woven scarf in cashmere, finished with hand-rolled edges.',
    materials: '100% cashmere.',
  },
  'silk-slip-dress': {
    description: 'A bias-cut slip dress in silk with fine straps and a softly draped skirt.',
    materials: '100% silk.',
  },
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.id === slug)
}

export function getProductDetail(productId: Product['id']): ProductDetail {
  return productDetails[productId]
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const byRank = (a: Product, b: Product) => a.featuredRank - b.featuredRank
  const sameCategory = products
    .filter((candidate) => candidate.id !== product.id && candidate.category === product.category)
    .sort(byRank)
  const otherCategories = products
    .filter((candidate) => candidate.id !== product.id && candidate.category !== product.category)
    .sort(byRank)

  return [...sameCategory, ...otherCategories].slice(0, limit)
}
