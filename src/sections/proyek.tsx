import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import Autoplay from 'embla-carousel-autoplay'
import { Panel, Pengantar } from '@/components/panel'
import { Gambar } from '@/components/gambar'
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel'
import { proyek } from '@/lib/konten'
import { cn } from '@/lib/utils'

const OPSI = { align: 'start' as const, loop: true, breakpoints: { '(min-width: 48rem)': { slidesToScroll: 3 } } }

export function Proyek() {
  const [api, setApi] = useState<CarouselApi>()
  const [halaman, setHalaman] = useState({ aktif: 0, jumlah: 0 })
  const [gerak] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  // Berhentinya diatur sendiri lewat kartu, bukan stopOnMouseEnter yang memakai seluruh area carousel
  const [plugins] = useState(() => [Autoplay({ delay: 4000, active: gerak })])
  const diKartu = useRef(false)

  /** Bergeser sendiri selama kursor tidak di atas kartu */
  const atur = useCallback(() => {
    // Plugin yang tidak aktif belum disiapkan Embla, jadi tidak boleh dipanggil
    const autoplay = gerak ? api?.plugins().autoplay : undefined
    if (diKartu.current) autoplay?.stop()
    else autoplay?.play()
  }, [api, gerak])
  // Hanya mouse; ketukan di layar sentuh juga memicu pointerenter
  const sorot = (masuk: boolean) => (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    diKartu.current = masuk
    atur()
  }

  useEffect(() => {
    if (!api) return
    const baca = () => setHalaman({ aktif: api.selectedScrollSnap(), jumlah: api.scrollSnapList().length })
    baca()
    api.on('select', baca).on('reInit', baca)
    return () => void api.off('select', baca).off('reInit', baca)
  }, [api])

  // Autoplay berhenti saat carousel ditekan, lalu jalan lagi setelah dilepas bila kursor tidak di atas kartu
  useEffect(() => {
    if (!api) return
    api.on('pointerUp', atur)
    return () => void api.off('pointerUp', atur)
  }, [api, atur])

  return (
    <Panel id="proyek" className="lg:grid lg:grid-cols-[400fr_838fr] lg:items-center lg:gap-6.5 lg:pb-13">
      <Pengantar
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
          {proyek.map(({ nama, gambar, warna, teks, isi }) => (
            // Di HP kartu tetap 270 px seperti laptop (280 dikurangi celah), kartu sebelahnya terlihat sedikit
            <CarouselItem key={nama} className="basis-[280px] pl-2.5 md:basis-1/3 lg:pl-3.5">
              <article
                onPointerEnter={sorot(true)}
                onPointerLeave={sorot(false)}
                style={{ backgroundColor: warna, color: teks }}
                className="relative flex h-117 flex-col justify-end gap-4 overflow-hidden rounded-2xl px-5.5 pt-6 pb-6.5 text-primary-foreground select-none"
              >
                <Gambar nama={`proyek-${gambar}`} lebar="270px" draggable={false} className="absolute inset-x-0 top-0 w-full" />
                <Gambar nama={`logo-${gambar}`} lebar="56px" draggable={false} className="relative size-14 rounded-full" />
                <div className="relative">
                  <h3 className="text-judul-4">{nama}</h3>
                  <p className="mt-1.5">{isi}</p>
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-3 flex h-6 justify-center">
          {Array.from({ length: halaman.jumlah }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Halaman ${i + 1}`}
              aria-current={i === halaman.aktif}
              // Hitungan autoplay diulang, supaya halaman pilihan tidak langsung bergeser lagi
              onClick={() => {
                api?.scrollTo(i)
                atur()
              }}
              className="cursor-pointer p-2"
            >
              <span className={cn('block h-2 rounded-full transition-all duration-300', i === halaman.aktif ? 'w-6 bg-primary' : 'w-2 bg-moss')} />
            </button>
          ))}
        </div>
      </Carousel>
    </Panel>
  )
}
