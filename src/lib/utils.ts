import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Tanpa daftar ini, tailwind-merge mengira text-hero adalah warna dan membuangnya
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['hero', 'judul', 'judul-2', 'judul-3', 'judul-4', 'angka', 'besar', 'utama', 'kecil', 'label'],
    },
  },
})

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
