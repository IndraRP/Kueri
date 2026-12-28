import type { ComponentProps } from 'react'

const berkas = import.meta.glob<string>('@/assets/gambar/*.{avif,webp}', { eager: true, query: '?url', import: 'default' })

const LAPTOP = '(min-width: 48rem)'

/** Menyusun srcset dari nama berkas: hero-l-1397.avif berarti gambar "hero", versi laptop, lebar 1397 px. */
function srcSet(nama: string, format: 'avif' | 'webp') {
  const cocok = Object.entries(berkas).flatMap(([jalur, url]) => {
    const lebar = jalur.match(new RegExp(`/${nama}-(\\d+)\\.${format}$`))?.[1]
    return lebar ? [`${url} ${lebar}w`] : []
  })
  return cocok.join(', ') || undefined
}

type Props = Omit<ComponentProps<'img'>, 'src' | 'srcSet' | 'sizes'> & {
  nama: string
  /** Lebar tampil di laptop, untuk memilih berkas terkecil yang masih tajam */
  lebar: string
}

/** AVIF dulu, WebP untuk browser lama. Foto HP dan laptop dipotong terpisah. */
export function Gambar({ nama, lebar, alt = '', ...props }: Props) {
  const tunggal = srcSet(nama, 'avif')
  const hp = tunggal ? nama : `${nama}-hp`
  return (
    <picture className="contents [&>source]:hidden">
      {!tunggal && <source media={LAPTOP} type="image/avif" srcSet={srcSet(`${nama}-l`, 'avif')} sizes={lebar} />}
      {!tunggal && <source media={LAPTOP} type="image/webp" srcSet={srcSet(`${nama}-l`, 'webp')} sizes={lebar} />}
      <source type="image/avif" srcSet={srcSet(hp, 'avif')} sizes={tunggal ? lebar : '100vw'} />
      <img srcSet={srcSet(hp, 'webp')} sizes={tunggal ? lebar : '100vw'} alt={alt} loading="lazy" decoding="async" {...props} />
    </picture>
  )
}
