import { useState, type AnimationEvent, type CSSProperties, type SyntheticEvent } from 'react'
import { Gambar } from '@/components/gambar'

/** Ukuran berkas foto dan letak sambungannya, dalam piksel berkas. */
type Susunan = { lebar: number; tinggi: number; sambungan: number }

export type Tirai = {
  /** Foto yang menutup bagian kanan sambungan, lalu tepinya mundur ke sambungan */
  gambar: string
  hp: Susunan
  l: Susunan
}

type Props = {
  gambar: string
  tirai: Tirai
  lebar: string
  prioritas?: boolean
}

/**
 * Foto hero berlapis, mengikuti prototipe Figma: foto gudang tampil penuh dulu,
 * lalu tepi kanannya mundur ke sambungan dan membuka tumpukan nota di bawahnya.
 * Kedua foto diam; hanya tepi gudang yang bergerak.
 */
export function FotoTirai({ gambar, tirai, lebar, prioritas }: Props) {
  const { tahap, siap, selesai } = useTirai()

  const susunan = {
    '--rasio-hp': `${tirai.hp.lebar} / ${tirai.hp.tinggi}`,
    '--tepi-hp': `${(tirai.hp.sambungan / tirai.hp.lebar) * 100}%`,
    '--rasio-l': `${tirai.l.lebar} / ${tirai.l.tinggi}`,
    '--tepi-l': `${(tirai.l.sambungan / tirai.l.lebar) * 100}%`,
  } as CSSProperties

  return (
    <div className="foto-tirai" data-tahap={tahap} style={susunan}>
      <div className="foto-tirai-isi">
        <Gambar
          nama={gambar}
          lebar={lebar}
          loading={prioritas ? 'eager' : 'lazy'}
          fetchPriority={prioritas ? 'high' : undefined}
          onLoad={tahap === 'muat' ? siap('foto') : undefined}
          onError={tahap === 'muat' ? siap('foto') : undefined}
          className="absolute inset-0 size-full"
        />
        {tahap !== 'selesai' && (
          <div className="tirai">
            <Gambar
              nama={tirai.gambar}
              lebar="50vw"
              loading="eager"
              fetchPriority="high"
              onLoad={siap('tirai')}
              onError={siap('tirai')}
              onAnimationEnd={selesai}
              className="size-full"
            />
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Animasi berjalan setelah kedua foto selesai dimuat dan di-decode, supaya tidak ada yang muncul belakangan.
 * Dilewati bila pengunjung memilih mengurangi gerakan.
 */
function useTirai() {
  const [tahap, setTahap] = useState<'muat' | 'jalan' | 'selesai'>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'selesai' : 'muat',
  )
  // Dicatat per foto, karena satu foto bisa memicu load lagi saat srcset berganti
  const [dimuat, setDimuat] = useState<ReadonlySet<string>>(new Set())

  if (tahap === 'muat' && dimuat.size === 2) setTahap('jalan')

  const siap = (foto: 'foto' | 'tirai') => (e: SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget
      .decode()
      .catch(() => {})
      .finally(() => setDimuat((lama) => new Set(lama).add(foto)))
  }
  const selesai = (e: AnimationEvent<HTMLImageElement>) => {
    if (e.animationName === 'tirai-buka') setTahap('selesai')
  }

  return { tahap, siap, selesai }
}
