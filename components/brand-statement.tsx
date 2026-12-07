export function BrandStatement() {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="mx-auto flex w-full max-w-[1400px] flex-col items-center px-6 py-28 text-center md:px-10 md:py-44"
    >
      <p id="philosophy-heading" className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
        Our Philosophy
      </p>
      <blockquote className="mt-10 max-w-4xl font-serif text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.05] font-light tracking-[-0.03em] text-balance text-foreground">
        {'Fewer pieces, made better, worn for years.'}
      </blockquote>
    </section>
  )
}
