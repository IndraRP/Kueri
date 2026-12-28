import { Ajakan } from '@/sections/ajakan'
import { CaraKerja } from '@/sections/cara-kerja'
import { Contoh } from '@/sections/contoh'
import { Hero } from '@/sections/hero'
import { Layanan } from '@/sections/layanan'
import { Navigasi } from '@/sections/navigasi'
import { Proyek } from '@/sections/proyek'
import { Tentang } from '@/sections/tentang'

export default function App() {
  return (
    <>
      <a href="#layanan" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-card focus:p-3">
        Langsung ke layanan
      </a>
      <Navigasi />
      <main className="mx-auto max-w-[1440px]">
        <Hero />
        <Layanan />
        <Contoh />
        <CaraKerja />
        <Tentang />
        <Proyek />
        <Ajakan />
      </main>
    </>
  )
}
