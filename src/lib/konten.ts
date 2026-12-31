import { PackageIcon, UserCheckIcon } from 'lucide-react'
import { GedungIcon } from '@/components/ikon'

// Isi nomor WhatsApp bisnis, contoh '6281234567890'. Selama kosong, WhatsApp meminta pengunjung memilih kontak sendiri.
const NOMOR_WA = '6281770045507'

export const wa = (pesan: string) => `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`

export const PESAN = {
  umum: 'Halo Kueri Solution, saya ingin ngobrol soal kebutuhan usaha saya.',
  harga: 'Halo Kueri Solution, saya ingin tanya harga. Yang saya butuhkan: ',
  contoh: 'Halo Kueri Solution, saya ingin dibuatkan sistem seperti di contoh. Usaha saya: ',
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
  { nama: 'Company Profile', gambar: 'ikon-web', ringkas: 'Company Profile, katalog, dan booking', isi: 'Company Profile, katalog, atau booking.', harga: 'Rp2–7 juta' },
  { nama: 'Management Karyawan', gambar: 'ikon-absen', ringkas: 'Foto, lokasi, rekap bulanan', isi: 'Absen dari HP, izin, lembur, dan rekap bulanan.', harga: 'mulai Rp4 juta' },
  { nama: 'Management System', gambar: 'ikon-stok', ringkas: 'Company profile, manajemen gudang & transaksi', isi: 'Catat arus barang masuk, keluar, dan selisih stok dalam satu sistem praktis.', harga: 'mulai Rp8 juta' },
]

// Prototipe Figma untuk contoh stok dan absensi
const PROTOTIPE_SISTEM =
  'https://www.figma.com/proto/ql1aBNV71CFH4G3i6A77XV/Sakelar-Solution---Forest-dan-Champagne?node-id=135-1910&viewport=-788%2C105%2C0.15&t=Dc4ZAeKYlPd5mnYv-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=135%3A1910&show-proto-sidebar=1&page-id=1%3A4'

/** Tanpa `tautan`, kartu membuka WhatsApp untuk meminta contohnya. */
export const contoh: { nama: string; gambar: string; Ikon: typeof GedungIcon; isi: string; tautan?: string }[] = [
  {nama: 'Company Profile',gambar: 'profil',Ikon: GedungIcon,isi: 'Katalog produk, profil usaha, hingga alur booking.'},{ nama: 'Management Karyawan', gambar: 'absensi', Ikon: UserCheckIcon, isi: 'Absen foto & lokasi dari HP, izin, hingga rekap bulanan.', tautan: PROTOTIPE_SISTEM },{ nama: 'Management System', gambar: 'stok', Ikon: PackageIcon, isi: 'Arus barang masuk, keluar, dan transaksi dalam satu tempat.', tautan: PROTOTIPE_SISTEM },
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

/**
 * Urutan dan isi mengikuti Figma. `gambar` dipakai untuk proyek-<gambar> dan logo-<gambar>;
 * `warna` menyambung bagian bawah gambarnya, `teks` hanya untuk latar terang.
 */
export const proyek: { nama: string; gambar: string; warna: string; teks?: string; isi: string }[] = [
  { nama: 'Rajut Wijaya', gambar: 'rajut', warna: '#060b18', isi: 'Website profil dan informasi untuk organisasi mahasiswa.' },
  { nama: 'Kampung Budaya', gambar: 'kampung', warna: '#3c090c', isi: 'Website publikasi dan informasi acara budaya kampus.' },
  { nama: 'Terra', gambar: 'terra', warna: '#5e745d', isi: 'Desain antarmuka website bertema lingkungan.'},
  { nama: 'Management Gudang', gambar: 'scan', warna: '#ffde59', teks: '#0b1d68', isi: 'Sistem manajemen gudang berbasis barcode (Scan Logistik).' },
  { nama: 'BarberinAja', gambar: 'barber', warna: '#18191b', isi: 'Aplikasi pemesanan jadwal dan layanan barbershop.'},
  { nama: 'TopUp Kingdom', gambar: 'topup', warna: '#051b0c', isi: 'Platform transaksi dan layanan top up digital.'},
]
