import { RotateCcw, ShieldCheck, Truck, type LucideIcon } from 'lucide-react'

const trustItems: { icon: LucideIcon; label: string }[] = [
  { icon: Truck, label: 'Free shipping over $150' },
  { icon: RotateCcw, label: '30-day returns' },
  { icon: ShieldCheck, label: 'Secure checkout' },
]

export function TrustRow() {
  return (
    <ul className="grid grid-cols-3 gap-3">
      {trustItems.map(({ icon: Icon, label }) => (
        <li key={label} className="flex flex-col items-center gap-2 text-center text-xs leading-snug text-muted-foreground">
          <Icon className="size-5 text-foreground" aria-hidden="true" />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  )
}
