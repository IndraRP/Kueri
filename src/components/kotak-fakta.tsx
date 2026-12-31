import { cn } from '@/lib/utils'

export function KotakFakta({ isi, className }: { isi: { angka: string; keterangan: string }[]; className?: string }) {
  return (
    <ul className={cn('grid gap-2 lg:gap-3', className)}>
      {isi.map(({ angka, keterangan }) => (
        <li key={keterangan}>
          <div className="h-full rounded-[10px] bg-champagne-muda px-3.5 py-[15px] lg:px-5 lg:py-[17px]">
            <p className="text-angka-hp text-primary lg:text-angka">{angka}</p>
            <p className="text-kecil text-muted-foreground">{keterangan}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
