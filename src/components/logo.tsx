import simbol from '@/assets/logo.svg'
import { cn } from '@/lib/utils'

/** Tinggi logo mengikuti ukuran huruf di className, misalnya text-[52px]. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-[0.219em]', className)}>
      <img src={simbol} alt="" width="56" height="56" className="size-[0.875em]" />
      <span className="text-[0.5625em] leading-[calc(8/9)] font-extrabold tracking-[-0.018em]">
        Sakelar
        <br />
        Solution
      </span>
    </span>
  )
}
