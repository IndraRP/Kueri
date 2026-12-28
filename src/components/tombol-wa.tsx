import type { ComponentProps } from 'react'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { wa } from '@/lib/konten'

export function TombolWa({ pesan, children, size, ...props }: ComponentProps<typeof Button> & { pesan: string }) {
  return (
    <Button asChild size={size} {...props}>
      <a href={wa(pesan)} target="_blank" rel="noopener noreferrer">
        <span>{children}</span>
        <span className="grid size-[2.2em] place-items-center rounded-full bg-accent text-accent-foreground">
          <ArrowRightIcon className="size-[1em]" />
        </span>
      </a>
    </Button>
  )
}
