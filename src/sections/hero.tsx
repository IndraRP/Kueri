import kabut from '@/assets/gambar/kabut-hero.webp'
import type { Tirai } from '@/components/foto-tirai'
import { Gambar } from '@/components/gambar'
import { KotakFakta } from '@/components/kotak-fakta'
import { LatarFoto } from '@/components/panel'
import { TombolWa } from '@/components/tombol-wa'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { fakta, layanan, PESAN } from '@/lib/konten'
import { cn } from '@/lib/utils'

// Kartu bergeser ke kanan saat layar menyempit, supaya tidak menimpa judul selebar 552 px
const LETAK = [
  'lg:top-[212px] lg:right-[min(170px,calc(100%-994px))]',
  'lg:top-[344px] lg:right-[min(62px,calc(100%-994px))]',
  'lg:top-[476px] lg:right-[min(134px,calc(100%-994px))]',
]

// Foto gudang menutup tumpukan nota lalu tepinya mundur ke sambungan, seperti prototipe Figma.
// Angka dalam piksel berkas hero-hp-746 dan hero-l-1397; gudang-hp dan gudang-l dipotong tepat dari sambungan itu.
const TIRAI: Tirai = {
  gambar: 'gudang',
  hp: { lebar: 746, tinggi: 682, sambungan: 383 },
  l: { lebar: 1397, tinggi: 1312, sambungan: 723 },
}

export function Hero() {
  return (
    <section id="beranda" className="p-2 lg:px-4 lg:pt-0">
      <div className="relative flex flex-col gap-6 overflow-hidden rounded-[14px] bg-muted pt-23 pb-3 lg:h-[836px] lg:overflow-visible lg:rounded-none lg:p-0">
        <div className="relative z-10 px-4 lg:absolute lg:top-[182px] lg:left-10 lg:p-0 xl:left-18">
          <Badge>
            <span className="lg:hidden">Untuk&nbsp;</span>
            <span className="max-lg:hidden">Website dan sistem untuk&nbsp;</span>
            usaha di Malang Raya
          </Badge>
          <h1 className="mt-3 text-hero-hp lg:mt-5.5 lg:text-hero">
            Pindah dari nota
            <br />
            ke <span className="text-moss">sistem.</span>
          </h1>
          <p className="mt-3 mb-5.5 text-muted-foreground lg:mt-4.5 lg:mb-7.5 lg:w-[490px] lg:text-besar">
            Kami membuat website, sistem stok, dan absensi yang mengikuti cara kerja usaha Anda.
          </p>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-7">
            <TombolWa pesan={PESAN.umum} className="w-full md:w-auto">
              Ngobrol lewat WhatsApp
            </TombolWa>
            <Button asChild variant="link" size="link">
              <a href="#contoh">Lihat contoh</a>
            </Button>
          </div>
        </div>

        <LatarFoto gambar="hero" tirai={TIRAI} kabut={kabut} lebar="calc(50vw + 169px)" posisi="lg:left-[535px]" prioritas className="mx-3 h-80 lg:mx-0 lg:h-auto">
          <ul className="absolute inset-x-2 bottom-3 flex flex-col gap-2 lg:static">
            {layanan.map(({ nama, gambar, ringkas }, i) => (
              <li key={nama} className={cn('lg:absolute lg:w-[338px]', LETAK[i])}>
                <a href="#layanan" className="kaca flex items-center gap-3.5 rounded-[14px] p-2 pr-3.5 lg:gap-4 lg:p-2.5 lg:pr-5.5">
                  <Gambar nama={gambar} lebar="88px" loading="eager" width="76" height="76" className="size-14 rounded-[9px] lg:size-19" />
                  <span>
                    <span className="block font-semibold lg:text-label">{nama}</span>
                    <span className="block text-kecil lg:mt-0.5">{ringkas}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </LatarFoto>

        <KotakFakta isi={fakta} className="-mt-3 grid-cols-2 px-3 md:grid-cols-4 lg:absolute lg:top-[702px] lg:left-10 lg:mt-0 lg:grid-cols-[repeat(4,176px)] lg:p-0 xl:left-18" />
      </div>
    </section>
  )
}
