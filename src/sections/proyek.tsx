import { useEffect, useState } from 'react'
import Autoplay from 'embla-carousel-autoplay'
import { Panel, Pengantar } from '@/components/panel'
import { Card } from '@/components/ui/card'
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel'
import { proyek } from '@/lib/konten'
import { cn } from '@/lib/utils'

const OPSI = { loop: true, breakpoints: { '(min-width: 48rem)': { slidesToScroll: 3 } } }

export function Proyek() {
  const [api, setApi] = useState<CarouselApi>()
  const [halaman, setHalaman] = useState({ aktif: 0, jumlah: 0 })
  const [plugins] = useState(() => [
    Autoplay({
      delay: 4000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      active: !matchMedia('(prefers-reduced-motion: reduce)').matches,
      // Titik halaman ikut dihitung, supaya carousel tetap berhenti saat titiknya disorot
      rootNode: (jendela) => jendela.parentElement,
    }),
  ])

  useEffect(() => {
    if (!api) return
    const baca = () => setHalaman({ aktif: api.selectedScrollSnap(), jumlah: api.scrollSnapList().length })
    baca()
    api.on('select', baca).on('reInit', baca)
    return () => void api.off('select', baca).off('reInit', baca)
  }, [api])

  return (
    <Panel id="proyek" className="lg:grid lg:grid-cols-[400fr_838fr] lg:items-center lg:gap-6.5 lg:pb-13">
      <Pengantar
        label="Proyek kami"
        judul={
          <>
            Yang sudah <span className="text-moss">kami buat</span>
          </>
        }
        className="lg:mb-9"
      >
        Setiap proyek diberi label jenisnya, supaya jelas mana tugas kampus dan mana aplikasi sendiri.
      </Pengantar>

      <Carousel opts={OPSI} plugins={plugins} setApi={setApi} aria-label="Proyek kami" className="min-w-0">
        <CarouselContent className="-ml-2.5 cursor-grab active:cursor-grabbing lg:-ml-3.5">
          {proyek.map(({ nama, Ikon, isi }) => (
            <CarouselItem key={nama} className="pl-2.5 md:basis-1/3 lg:pl-3.5">
              <Card className="relative flex h-75 flex-col justify-end gap-4 rounded-2xl bg-secondary px-5.5 pb-6.5 select-none md:h-117">
                <span className="absolute top-[23px] left-[21px] text-kecil text-muted-foreground">Gambar menyusul</span>
                <span className="grid size-14 place-items-center rounded-full bg-card text-primary">
                  <Ikon className="size-7" />
                </span>
                <div>
                  <h3 className="text-judul-4">{nama}</h3>
                  <p className="mt-1.5">{isi}</p>
                </div>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-3 flex h-6 justify-center">
          {Array.from({ length: halaman.jumlah }, (_, i) => (
            <button key={i} type="button" aria-label={`Halaman ${i + 1}`} aria-current={i === halaman.aktif} onClick={() => api?.scrollTo(i)} className="cursor-pointer p-2">
              <span className={cn('block h-2 rounded-full transition-all duration-300', i === halaman.aktif ? 'w-6 bg-primary' : 'w-2 bg-moss')} />
            </button>
          ))}
        </div>
      </Carousel>
    </Panel>
  )
}
