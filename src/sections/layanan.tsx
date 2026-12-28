import { ArrowRightIcon } from 'lucide-react'
import { Gambar } from '@/components/gambar'
import { Panel, Pengantar } from '@/components/panel'
import { TombolWa } from '@/components/tombol-wa'
import { Card } from '@/components/ui/card'
import { layanan, PESAN } from '@/lib/konten'

export function Layanan() {
  return (
    <Panel id="layanan" className="lg:grid lg:grid-cols-[440fr_760fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16">
      <Pengantar
        label="Layanan dan harga"
        judul={
          <>
            Tiga hal yang
            <br />
            kami <span className="text-moss">kerjakan</span>
          </>
        }
        className="lg:row-start-2 lg:mb-7.5"
      >
        Harga pasti ditulis di proposal, setelah kami tahu kebutuhan Anda.
      </Pengantar>

      <ul className="flex flex-col gap-2.5 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:gap-3">
        {layanan.map(({ nama, gambar, isi, harga }) => (
          <li key={nama}>
            <Card asChild className="group grid grid-cols-[56px_1fr_44px] items-center gap-x-3.5 gap-y-2.5 px-3.5 pt-3.5 pb-4.5 transition-colors hover:border-accent md:grid-cols-[88px_1fr_150px_48px] md:gap-x-5.5 md:gap-y-1 md:py-3.5 md:pr-5.5">
              <a href="#contoh">
                <Gambar nama={gambar} lebar="88px" width="88" height="88" className="size-14 rounded-[9px] md:row-span-2 md:size-22" />
                <h3 className="text-judul-3 md:self-end">{nama}</h3>
                <span className="grid size-11 place-items-center rounded-full border-[1.5px] border-primary text-primary transition-colors group-hover:border-accent group-hover:bg-accent md:col-start-4 md:row-span-2 md:row-start-1 md:size-12">
                  <ArrowRightIcon className="size-5" />
                </span>
                <p className="col-span-3 text-muted-foreground md:col-span-1 md:col-start-2 md:self-start">{isi}</p>
                <p className="col-span-3 text-label md:col-span-1 md:col-start-3 md:row-span-2 md:row-start-1">{harga}</p>
              </a>
            </Card>
          </li>
        ))}
      </ul>

      <TombolWa pesan={PESAN.harga} className="mt-4 mb-2 w-full md:w-auto lg:row-start-3 lg:my-0 lg:justify-self-start">
        Tanya harga<span className="max-md:hidden"> lewat WhatsApp</span>
      </TombolWa>
    </Panel>
  )
}
