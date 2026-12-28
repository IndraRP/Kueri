import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Tanpa daftar ini, tailwind-merge mengira text-hero adalah warna dan membuangnya
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['hero', 'hero-hp', 'judul', 'judul-hp', 'judul-2', 'judul-3', 'judul-4', 'angka', 'angka-hp', 'besar', 'utama', 'kecil', 'label'],
    },
  },
})

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
