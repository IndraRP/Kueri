import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export function KotakFakta({ isi, className }: { isi: { angka: string; keterangan: string }[]; className?: string }) {
  return (
    <ul className={cn('grid gap-2 lg:gap-3', className)}>
      {isi.map(({ angka, keterangan }) => (
        <li key={keterangan}>
          <Card className="h-full rounded-[10px] p-3.5 lg:px-5 lg:py-4">
            <p className="text-angka-hp text-primary lg:text-angka">{angka}</p>
            <p className="text-kecil text-muted-foreground">{keterangan}</p>
          </Card>
        </li>
      ))}
    </ul>
  )
}
