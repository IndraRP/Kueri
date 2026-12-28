# Sakelar Solution, landing page

React 19, Vite, TypeScript, Tailwind CSS 4, dan shadcn/ui. Desainnya ada di Figma, halaman "Website company profile" (Beranda laptop dan Beranda HP).

## Menjalankan

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil siap tayang di folder dist
```

Butuh Node.js 22 atau lebih baru.

## Yang paling sering diubah

| Mau mengubah | Berkas |
|---|---|
| Nomor WhatsApp, isi pesan, harga, teks kartu, daftar proyek | `src/lib/konten.ts` |
| Warna dan ukuran teks | `src/index.css` |
| Susunan tiap section | `src/sections/` |
| Judul dan deskripsi di Google | `index.html` |

Nomor WhatsApp masih kosong. Isi `NOMOR_WA` di `src/lib/konten.ts`, contoh `'6281234567890'`.

## Gambar

Simpan di `src/assets/gambar/` dengan nama `nama-versi-lebar.format`:

- `hero-l-1397.avif`: gambar "hero", versi laptop, lebar 1397 px
- `hero-hp-746.avif`: gambar yang sama, potongan untuk HP
- `ikon-web-176.avif`: satu potongan untuk semua layar

Sediakan AVIF dan WebP. `<Gambar nama="hero" lebar="873px" />` memilih berkas terkecil yang masih tajam di layar pengunjung.
