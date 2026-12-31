import kabut from '@/assets/gambar/kabut-ajakan.webp'
import { Logo } from '@/components/logo'
import { LatarFoto, Panel } from '@/components/panel'
import { TombolWa } from '@/components/tombol-wa'
import { PESAN, wa } from '@/lib/konten'

export function Ajakan() {
  return (
    <Panel id="hubungi" className="pt-14 lg:h-[640px] lg:overflow-visible lg:pt-21 lg:pb-0">
      <div className="relative z-10">
<<<<<<< HEAD
        <h2 className="mt-3.5 text-hero lg:mt-5">
          Mulai dari
          <br />
          ngobrol, <span className="text-moss">gratis.</span>
        </h2>
        <p className="mt-3 mb-5.5 text-muted-foreground lg:mt-4.5 lg:mb-7.5 lg:w-[470px] lg:text-besar">
          Ceritakan satu hal yang paling sering bikin repot di usaha Anda.
        </p>
        <TombolWa pesan={PESAN.umum}>
=======
        <h2 className="mt-3.5 text-hero-hp lg:mt-5 lg:text-hero">
          Mulai dari<br />ngobrol, <span className="text-moss">gratis.</span>
        </h2>
        <p className="mt-3 mb-5.5 text-muted-foreground lg:mt-4.5 lg:mb-7.5 lg:w-[470px] lg:text-besar">Ceritakan satu hal yang paling sering bikin repot di usaha Anda.</p>
        <TombolWa pesan={PESAN.umum} className="w-full md:w-auto">
>>>>>>> d922e782cf30e53e3621f1625288528ee8e5c5b6
          Ngobrol lewat WhatsApp
        </TombolWa>
      </div>

      <LatarFoto gambar="ajakan" kabut={kabut} lebar="calc(50vw + 169px)" posisi="lg:left-[535px]" className="mt-6 flex h-75 items-end p-2 lg:mt-0 lg:-bottom-4 lg:h-auto lg:px-10 lg:pb-12 xl:px-18">
        <footer className="kaca relative w-full rounded-[14px] px-[18px] pt-4 pb-3 lg:flex lg:items-center lg:justify-between lg:rounded-full lg:py-[12px] lg:pr-8 lg:pl-7">
          <Logo className="text-[40px] lg:text-[48px]" />
          <div className="mt-1 flex flex-wrap items-center gap-x-7 pt-1 lg:mt-0 lg:gap-x-9 lg:pt-0 lg:font-semibold">
            <a href={wa(PESAN.umum)} target="_blank" rel="noopener noreferrer" className="py-2.5 font-semibold hover:text-primary">
              WhatsApp
            </a>
            {/* Jadikan tautan setelah akun Instagram dibuat */}
            <a href="https://www.instagram.com/sakelarsolution/" target="_blank">
              <span className="py-2.5 font-semibold">Instagram</span>
            </a>
            <span className="max-lg:w-full max-lg:pt-1">Malang Raya, Jawa Timur</span>
          </div>
        </footer>
      </LatarFoto>
    </Panel>
  )
}
