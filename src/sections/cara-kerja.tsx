import kabut from '@/assets/gambar/kabut-cara.webp'
import { KotakFakta } from '@/components/kotak-fakta'
import { LatarFoto, Panel, Pengantar } from '@/components/panel'
import { langkah, pembayaran } from '@/lib/konten'

export function CaraKerja() {
  return (
    <Panel id="cara-kerja" className="lg:flex lg:h-[740px] lg:items-center lg:overflow-visible lg:py-0">
      {/* pb-9 mengangkat blok 18 px dari tengah, seperti letaknya di Figma */}
      <div className="relative z-10 lg:w-[480px] lg:pb-9">
        <Pengantar
          judul={
            <>
              Lima langkah,
              <br />
              <span className="text-moss">tiga kali bayar</span>
            </>
          }
          className="lg:mb-8.5"
        >
          Bagian terakhir dibayar setelah Anda mencobanya.
        </Pengantar>
        <KotakFakta isi={pembayaran} className="grid-cols-3" />
      </div>

      <LatarFoto gambar="meja" kabut={kabut} lebar="calc(50vw + 224px)" posisi="lg:left-[480px]" className="mt-2.5 px-2 pt-18 pb-2 lg:mt-0 lg:p-0">
        <ol className="relative flex flex-col gap-2 lg:absolute lg:top-[114px] lg:right-16 lg:w-[min(640px,50%)] lg:gap-[17px]">
          {langkah.map(({ nama, isi }, i) => (
            <li
              key={nama}
              style={{ '--geser': `${i * 20}px` } as React.CSSProperties}
              className="kaca flex items-center gap-4.5 rounded-[14px] py-3.5 pr-5.5 pl-4 lg:ml-(--geser) lg:w-[calc(100%-80px)]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-card text-judul-4 text-primary">{i + 1}</span>
              <div>
                <h3 className="text-judul-4">{nama}</h3>
                <p className="mt-0.5">{isi}</p>
              </div>
            </li>
          ))}
        </ol>
      </LatarFoto>
    </Panel>
  )
}
