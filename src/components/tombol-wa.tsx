import type { ComponentProps } from 'react'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { wa } from '@/lib/konten'

// Sisi miring setinggi tombol (3em), condong 0.9em
const MIRING = '[clip-path:polygon(0.9em_0,100%_0,100%_100%,0_100%)]'
const GESER = 'transition-transform duration-600 ease-in-out motion-reduce:transition-none'

/**
 * Badan hijau dengan ujung emas. Saat disorot lapisan emas bergeser ke kiri menutupi badan,
 * lalu ujung hijau masuk dari kanan, sehingga warnanya bertukar.
 */
export function TombolWa({ pesan, children, size, ...props }: ComponentProps<typeof Button> & { pesan: string }) {
  return (
    <Button asChild size={size} {...props}>
      <a href={wa(pesan)} target="_blank" rel="noopener noreferrer">
        <span aria-hidden className={`absolute inset-y-0 left-0 w-[calc(100%+0.9em)] translate-x-[calc(100%-3.9em)] bg-accent group-hover:-translate-x-[0.9em] ${MIRING} ${GESER}`} />
        <span aria-hidden className={`absolute inset-y-0 right-0 w-[3em] translate-x-full bg-primary group-hover:translate-x-0 ${MIRING} ${GESER}`} />
        <span className="relative">{children}</span>
        <span className="relative grid h-full w-[3em] place-items-center pl-[0.45em] text-foreground transition-colors duration-600 group-hover:text-primary-foreground">
          <ArrowRightIcon className="size-[1em]" />
        </span>
      </a>
    </Button>
  )
}
