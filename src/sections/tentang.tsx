import { Gambar } from '@/components/gambar'
import { Panel, Pengantar } from '@/components/panel'
import { cn } from '@/lib/utils'

export function Tentang() {
  return (
    <Panel id="tentang" className="lg:grid lg:grid-cols-[500fr_660fr] lg:items-center lg:gap-26">
      <Pengantar
        judul={
          <>
            Dikerjakan langsung oleh <span className="text-moss">kami berdua</span>
          </>
        }
        className="lg:mb-0"
      >
        Anda bicara dengan orang yang mengerjakan, dari obrolan pertama sampai sistemnya dipakai.
      </Pengantar>

      <ul className="flex flex-col gap-3 lg:gap-4">
        <Orang nama="Gavril" tugas="Desain dan komunikasi dengan Anda" lapisan="bg-primary/45" />
        <Orang nama="Indra" tugas="Sistem, database, dan server" lapisan="bg-accent/50" balik />
      </ul>
    </Panel>
  )
}

/** Kartu orang: kotak huruf depan di satu sisi, nama dan tugas di atas kaca. Kartu Indra dibalik. */
function Orang({ nama, tugas, lapisan, balik }: { nama: string; tugas: string; lapisan: string; balik?: boolean }) {
  return (
    <li className={cn('relative flex items-center gap-3.5 overflow-hidden rounded-xl px-4 py-4.5 lg:h-48 lg:gap-8 lg:px-10 lg:py-0', balik && 'flex-row-reverse')}>
      <Gambar nama={nama.toLowerCase()} lebar="660px" className="absolute inset-0 size-full object-cover" />
      <span className={cn('absolute inset-0', lapisan)} />
      <span
        aria-hidden
        className={cn(
          'relative grid size-21 shrink-0 place-items-center rounded-[10px] bg-muted text-[2.25rem] leading-none font-extrabold text-primary lg:size-28 lg:text-[3rem]',
          balik ? 'lg:bg-primary lg:text-champagne-muda' : 'lg:bg-champagne-muda',
        )}
      >
        {nama[0]}
      </span>
      <div className="kaca relative flex-1 rounded-[14px] px-3.5 py-[11px] lg:px-6 lg:py-5">
        <h3 className="text-judul-3 lg:text-judul-2">{nama}</h3>
        <p className="mt-0.5 lg:mt-1 lg:text-besar">{tugas}</p>
      </div>
    </li>
  )
}
