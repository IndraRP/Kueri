import type { ComponentProps, ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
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
  kabut: string
  /** Lebar dan letak foto di dalam panel laptop */
  lebar: string
  posisi: string
  className?: string
  prioritas?: boolean
  children?: ReactNode
}

/** Foto di dalam bingkai pada HP, menjadi latar panel dengan kabut gading pada laptop. */
export function LatarFoto({ gambar, kabut, lebar, posisi, className, prioritas, children }: LatarProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-[10px] lg:absolute lg:inset-0 lg:rounded-none', className)}>
      <Gambar
        nama={gambar}
        lebar={lebar}
        loading={prioritas ? 'eager' : 'lazy'}
        fetchPriority={prioritas ? 'high' : undefined}
        className={cn('absolute inset-0 size-full object-cover', posisi)}
      />
      <img src={kabut} alt="" loading="lazy" className="absolute top-0 left-0 hidden h-full w-[1408px] max-w-none lg:block" />
      {children}
    </div>
  )
}
