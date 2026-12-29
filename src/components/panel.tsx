import type { ComponentProps, ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { FotoTirai, type Tirai } from '@/components/foto-tirai'
import { Gambar } from '@/components/gambar'
import { cn } from '@/lib/utils'

/** Panel gading membulat, bingkai semua section. */
export function Panel({ id, className, ...props }: ComponentProps<'div'>) {
  return (
    <section id={id} className="scroll-mt-15 px-2 pb-2 lg:scroll-mt-19 lg:px-4 lg:pb-4">
      <div className={cn('relative overflow-hidden rounded-[14px] bg-muted px-4 pt-18 pb-4 lg:rounded-2xl lg:px-10 lg:py-22 xl:px-18', className)} {...props} />
    </section>
  )
}

export function Pengantar({ label, judul, className, children }: { label: string; judul: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div className={cn('mb-5.5', className)}>
      <Badge>{label}</Badge>
      <h2 className="mt-3.5 text-judul-hp lg:mt-5 lg:text-judul">{judul}</h2>
      <p className="mt-3 text-muted-foreground lg:mt-4 lg:text-besar">{children}</p>
    </div>
  )
}

type LatarProps = {
  gambar: string
  /** Lapisan pembuka di atas foto, lihat FotoTirai */
  tirai?: Tirai
  kabut: string
  /** Lebar foto di laptop, dari tepi kirinya sampai tepi kanan layar */
  lebar: string
  posisi: string
  className?: string
  prioritas?: boolean
  children?: ReactNode
}

/**
 * Foto di dalam bingkai pada HP, menjadi latar panel dengan kabut gading pada laptop.
 * Di laptop foto menembus celah panel sampai tepi kanan layar, juga saat layar lebih lebar dari 1440 px.
 */
export function LatarFoto({ gambar, tirai, kabut, lebar, posisi, className, prioritas, children }: LatarProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-[10px] lg:absolute lg:inset-0 lg:overflow-visible lg:rounded-none', className)}>
      {/* Pembungkus yang direntangkan, karena img dengan left dan right tetap memakai lebar aslinya */}
      <div className={cn('absolute inset-0 overflow-hidden lg:-right-[calc(1rem+max(0px,50vw-720px))]', posisi)}>
        {tirai ? (
          <FotoTirai gambar={gambar} tirai={tirai} lebar={lebar} prioritas={prioritas} />
        ) : (
          <Gambar
            nama={gambar}
            lebar={lebar}
            loading={prioritas ? 'eager' : 'lazy'}
            fetchPriority={prioritas ? 'high' : undefined}
            className="absolute inset-0 size-full object-cover"
          />
        )}
      </div>
      <img src={kabut} alt="" loading="lazy" className="absolute top-0 left-0 hidden h-full w-[1408px] max-w-none lg:block" />
      {children}
    </div>
  )
}
