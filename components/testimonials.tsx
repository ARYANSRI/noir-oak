const testimonials = [
  {
    quote: 'The wool coat looks better every season. It is the first thing I reach for.',
    name: 'Amara L.',
    city: 'Brooklyn',
  },
  {
    quote: 'Quiet pieces that fit into everything I own. Nothing feels like a trend.',
    name: 'Julian M.',
    city: 'London',
  },
  {
    quote: 'The leather has aged beautifully. Each pair feels more like mine.',
    name: 'Sofia R.',
    city: 'Milan',
  },
]

export function Testimonials() {
  return (
    <section
      aria-label="Customer testimonials"
      className="mx-auto w-full max-w-[1400px] px-6 py-20 md:px-10 md:py-32"
    >
      <ul className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
        {testimonials.map((testimonial) => (
          <li key={testimonial.name}>
            <figure className="border-t border-border pt-8">
              <blockquote className="font-serif text-2xl leading-snug font-light text-balance text-foreground">
                {`\u201C${testimonial.quote}\u201D`}
              </blockquote>
              <figcaption className="mt-6 text-xs tracking-[0.2em] text-muted-foreground uppercase">
                {`${testimonial.name}, ${testimonial.city}`}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
