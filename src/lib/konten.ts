import { ClockIcon, FileTextIcon, FilmIcon, PackageIcon, ScanLineIcon, Table2Icon, UserCheckIcon, UserIcon } from 'lucide-react'
import { DaunIcon, GedungIcon, TokoIcon } from '@/components/ikon'

// Isi nomor WhatsApp bisnis, contoh '6281234567890'. Selama kosong, WhatsApp meminta pengunjung memilih kontak sendiri.
const NOMOR_WA = ''

export const wa = (pesan: string) => `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`

export const PESAN = {
  umum: 'Halo Sakelar Solution, saya ingin ngobrol soal kebutuhan usaha saya.',
  harga: 'Halo Sakelar Solution, saya ingin tanya harga. Yang saya butuhkan: ',
  contoh: 'Halo Sakelar Solution, saya ingin dibuatkan sistem seperti di contoh. Usaha saya: ',
}

export const menu = [
  { nama: 'Layanan', href: '#layanan' },
  { nama: 'Contoh', href: '#contoh' },
  { nama: 'Cara kerja', href: '#cara-kerja' },
  { nama: 'Tentang kami', href: '#tentang' },
]

export const fakta = [
  { angka: 'Rp2 juta', keterangan: 'harga mulai' },
  { angka: '3 kali bayar', keterangan: '40%, 30%, 30%' },
  { angka: '14–30 hari', keterangan: 'garansi bug' },
  { angka: 'Berdua', keterangan: 'desain dan sistem' },
]

export const layanan = [
  { nama: 'Website', gambar: 'ikon-web', ringkas: 'Profil, katalog, dan booking', isi: 'Profil usaha, katalog, atau booking lewat WhatsApp.', harga: 'Rp2–7 juta' },
  { nama: 'Stok gudang', gambar: 'ikon-stok', ringkas: 'Masuk, keluar, dan selisih', isi: 'Barang masuk, keluar, dan selisih tercatat di satu tempat.', harga: 'mulai Rp8 juta' },
  { nama: 'Absensi', gambar: 'ikon-absen', ringkas: 'Foto, lokasi, rekap bulanan', isi: 'Absen dari HP, izin, lembur, dan rekap bulanan.', harga: 'mulai Rp5 juta' },
]

// Prototipe Figma untuk contoh stok dan absensi
const PROTOTIPE_SISTEM =
  'https://www.figma.com/proto/ql1aBNV71CFH4G3i6A77XV/Sakelar-Solution---Forest-dan-Champagne?node-id=135-1910&viewport=-788%2C105%2C0.15&t=Dc4ZAeKYlPd5mnYv-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=135%3A1910&show-proto-sidebar=1&page-id=1%3A4'

/** Tanpa `tautan`, kartu membuka WhatsApp untuk meminta contohnya. */
export const contoh: { nama: string; gambar: string; Ikon: typeof GedungIcon; isi: string; tautan?: string }[] = [
  { nama: 'Company profile', gambar: 'profil', Ikon: GedungIcon, isi: 'Produk, cerita usaha, dan kontak.' },
  { nama: 'Stok toko bangunan', gambar: 'stok', Ikon: PackageIcon, isi: 'Barang yang perlu dipesan hari ini.', tautan: PROTOTIPE_SISTEM },
  { nama: 'Absensi karyawan', gambar: 'absensi', Ikon: UserCheckIcon, isi: 'Foto, lokasi, dan rekap bulanan.', tautan: PROTOTIPE_SISTEM },
]

export const pembayaran = [
  { angka: '40%', keterangan: 'di awal' },
  { angka: '30%', keterangan: 'desain disetujui' },
  { angka: '30%', keterangan: 'sebelum dipakai' },
]

export const langkah = [
  { nama: 'Ngobrol', isi: 'Kami lihat cara kerja usaha Anda. Gratis.' },
  { nama: 'Proposal dan kontrak', isi: 'Fitur, jadwal mingguan, dan surat perjanjian kerja.' },
  { nama: 'Desain', isi: 'Anda mencoba tampilannya lebih dulu.' },
  { nama: 'Dibuat dan dicoba', isi: 'Anda mencoba dengan data contoh.' },
  { nama: 'Dipakai', isi: 'Pindah ke domain Anda, lengkap dengan video panduan.' },
]

export const proyek = [
  { nama: 'Kampung Budaya UB 2026', Ikon: Table2Icon, isi: 'Situs acara kampus, oleh Gavril.' },
  { nama: 'ScanLogistik', Ikon: ScanLineIcon, isi: 'Sistem gudang dengan barcode, oleh Indra.' },
  { nama: 'Barberinaja', Ikon: ClockIcon, isi: 'Aplikasi booking barbershop, oleh Indra.' },
  { nama: 'Rajut Wijaya', Ikon: UserIcon, isi: 'Situs organisasi mahasiswa, oleh Gavril.' },
  { nama: 'WiCafe', Ikon: FileTextIcon, isi: 'Sistem kasir kafe dan laporannya, oleh Indra.' },
  { nama: 'Procella', Ikon: PackageIcon, isi: 'Konsep toko online furnitur, oleh Gavril.' },
  { nama: 'Terra', Ikon: DaunIcon, isi: 'Desain situs lingkungan, oleh Gavril.' },
  { nama: 'Friendchise', Ikon: TokoIcon, isi: 'Situs cari waralaba, oleh Indra.' },
  { nama: 'Flickora', Ikon: FilmIcon, isi: 'Aplikasi info film dan bioskop, oleh Indra.' },
]
