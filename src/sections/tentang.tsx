import { Gambar } from '@/components/gambar'
import { Panel, Pengantar } from '@/components/panel'
import { cn } from '@/lib/utils'

export function Tentang() {
  return (
    <Panel id="tentang" className="lg:grid lg:grid-cols-[500fr_660fr] lg:items-center lg:gap-26">
      <Pengantar
        label="Tentang kami"
        judul={
          <>
            Dikerjakan langsung oleh <span className="text-moss">kami berdua</span>
          </>
        }
        className="lg:mb-0"
      >
        Anda bicara dengan orang yang mengerjakan, dari obrolan pertama sampai sistemnya dipakai.
      </Pengantar>

      <ul>
        <Orang nama="Gavril" tugas="Desain dan komunikasi dengan Anda" lapisan="bg-primary/45" className="rounded-l-[74px] rounded-r-[4px] pr-4 pl-8 lg:rounded-l-[100px] lg:pr-10 lg:pl-11" />
        <Orang nama="Indra" tugas="Sistem, database, dan server" lapisan="bg-accent/50" className="flex-row-reverse rounded-l-[4px] rounded-r-[74px] pr-8 pl-4 lg:rounded-r-[100px] lg:pr-11 lg:pl-10" />
      </ul>
    </Panel>
  )
}

function Orang({ nama, tugas, lapisan, className }: { nama: string; tugas: string; lapisan: string; className: string }) {
  return (
    <li className={cn('relative flex items-center gap-3.5 overflow-hidden py-6 lg:min-h-50 lg:gap-8 lg:py-9', className)}>
      <Gambar nama={nama.toLowerCase()} lebar="660px" className="absolute inset-0 size-full object-cover" />
      <span className={cn('absolute inset-0', lapisan)} />
      {/* Bulatan ini tempat foto orangnya */}
      <span className="relative size-21 shrink-0 rounded-full bg-muted lg:size-28" />
      <div className="kaca relative flex-1 rounded-[14px] px-3.5 py-3 lg:px-6 lg:py-5">
        <h3 className="text-judul-3 lg:text-judul-2">{nama}</h3>
        <p className="mt-0.5 lg:mt-1 lg:text-besar">{tugas}</p>
      </div>
    </li>
  )
}
