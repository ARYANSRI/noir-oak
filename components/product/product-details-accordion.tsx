import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import type { ProductDetail } from '@/lib/product-details'

const triggerClassName = 'py-4 text-xs tracking-[0.2em] text-foreground uppercase'
const contentClassName = 'leading-relaxed text-muted-foreground'

type ProductDetailsAccordionProps = {
  detail: ProductDetail
}

export function ProductDetailsAccordion({ detail }: ProductDetailsAccordionProps) {
  return (
    <Accordion defaultValue={['details']} className="border-y border-border">
      <AccordionItem value="details" className="border-border">
        <AccordionTrigger className={triggerClassName}>Details</AccordionTrigger>
        <AccordionContent className={contentClassName}>
          <p>{detail.description}</p>
          <p>{'Designed to be worn for years and to soften with wear.'}</p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="materials" className="border-border">
        <AccordionTrigger className={triggerClassName}>Materials &amp; Care</AccordionTrigger>
        <AccordionContent className={contentClassName}>
          <p>{detail.materials}</p>
          <p>{'Wash cold, lay flat to dry, and steam gently to refresh.'}</p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="shipping" className="border-border">
        <AccordionTrigger className={triggerClassName}>Shipping &amp; Returns</AccordionTrigger>
        <AccordionContent className={contentClassName}>
          <p>{'Complimentary standard shipping on orders over $150. Orders are dispatched within two business days.'}</p>
          <p>{'Returns are accepted within 30 days of delivery, with items unworn and in their original packaging.'}</p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
