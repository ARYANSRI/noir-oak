export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-10 text-center md:flex-row md:px-10 md:text-left">
        <p className="font-serif text-xl tracking-[0.14em] text-foreground">{'NOIR & OAK'}</p>
        <p className="text-sm text-muted-foreground">
          {`© ${currentYear} NOIR & OAK. All rights reserved.`}
        </p>
      </div>
    </footer>
  )
}
