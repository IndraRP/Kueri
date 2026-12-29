import { Gambar } from '@/components/gambar'
import { Panel, Pengantar } from '@/components/panel'
import { TombolWa } from '@/components/tombol-wa'
import { Button } from '@/components/ui/button'
import { contoh, PESAN, wa } from '@/lib/konten'

export function Contoh() {
  return (
    <Panel id="contoh" className="lg:grid lg:grid-cols-[400fr_838fr] lg:items-center lg:gap-6.5">
      <div>
        <Pengantar
          label="Contoh sistem"
          judul={
            <>
              Coba dulu <span className="text-moss">contohnya</span>
            </>
          }
          className="lg:mb-7.5"
        >
          Tiga sistem ini kami buat sendiri sebagai contoh. Nama usaha dan datanya karangan.
        </Pengantar>
        <div className="mb-5.5 flex flex-wrap items-center gap-6.5 lg:mb-0">
          <TombolWa pesan={PESAN.contoh} className="w-full md:w-auto">
            Minta dibuatkan
          </TombolWa>
          <Button asChild variant="link" size="link" className="max-md:hidden">
            <a href="#cara-kerja">Cara kerja</a>
          </Button>
        </div>
      </div>

      <ul className="grid gap-2.5 md:grid-cols-3 lg:gap-3.5">
        {contoh.map(({ nama, gambar, Ikon, isi, tautan }) => (
          <li key={nama}>
            <a
              href={tautan ?? wa(`Halo Sakelar Solution, saya ingin melihat contoh ${nama}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex h-90 flex-col justify-end gap-4 overflow-hidden rounded-2xl bg-foreground px-5.5 pt-6 pb-6.5 text-primary-foreground md:h-117"
            >
              <Gambar nama={gambar} lebar="270px" className="absolute inset-0 size-full object-cover" />
              <span className="gelap absolute inset-0" />
              <span className="relative grid size-14 place-items-center rounded-full bg-card text-primary">
                <Ikon className="size-7" />
              </span>
              <div className="relative">
                <h3 className="text-judul-4">{nama}</h3>
                <p className="mt-1.5">{isi}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
