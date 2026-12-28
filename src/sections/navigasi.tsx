import { useEffect, useState } from 'react'
import { ArrowRightIcon, MenuIcon, XIcon } from 'lucide-react'
import { Logo } from '@/components/logo'
import { TombolWa } from '@/components/tombol-wa'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { menu, PESAN } from '@/lib/konten'
import { cn } from '@/lib/utils'

/** Berbahan kaca di atas hero, menjadi bilah gading polos setelah hero lewat. */
export function Navigasi() {
  const [lewat, setLewat] = useState(false)

  useEffect(() => {
    const pengamat = new IntersectionObserver(([hero]) => setLewat(!hero.isIntersecting), { rootMargin: '-76px 0px 0px' })
    pengamat.observe(document.getElementById('beranda')!)
    return () => pengamat.disconnect()
  }, [])

  return (
    <header className={cn('fixed inset-x-0 top-0 z-40 transition-colors', lewat && 'border-b bg-muted')}>
      <div
        className={cn(
          'mx-auto flex max-w-[1440px] items-center justify-between lg:px-14 xl:px-22',
          lewat ? 'h-15 pr-3.5 pl-6 lg:h-19' : 'max-lg:kaca max-lg:mx-5 max-lg:mt-5 max-lg:h-14 max-lg:rounded-full max-lg:pr-2 max-lg:pl-4 lg:h-31 lg:pt-5',
        )}
      >
        <a href="#beranda" aria-label="Sakelar Solution, ke atas" className="py-1">
          <Logo className={cn('text-[36px]', lewat ? 'lg:text-[42px]' : 'lg:text-[52px]')} />
        </a>
        <nav aria-label="Utama" className={cn('hidden gap-8 lg:flex', !lewat && 'kaca rounded-full px-7.5 py-1')}>
          {menu.map(({ nama, href }) => (
            <a key={href} href={href} className="py-2.5 font-semibold hover:text-primary">
              {nama}
            </a>
          ))}
        </nav>
        <TombolWa pesan={PESAN.umum} size="sm" className="hidden lg:inline-flex">
          Hubungi kami
        </TombolWa>
        <MenuHp />
      </div>
    </header>
  )
}

function MenuHp() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Buka menu" className="lg:hidden">
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="top" showCloseButton={false} aria-describedby={undefined} className="h-dvh gap-0 border-0 bg-muted">
        <div className="flex h-15 items-center justify-between border-b pr-3.5 pl-6">
          <SheetTitle>
            <Logo className="text-[36px]" />
          </SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" size="icon" aria-label="Tutup menu">
              <XIcon />
            </Button>
          </SheetClose>
        </div>
        <nav aria-label="Menu" className="flex-1 overflow-y-auto p-6">
          {menu.map(({ nama, href }) => (
            <SheetClose key={href} asChild>
              <a href={href} className="flex items-center justify-between border-b py-5.5 text-judul-3">
                {nama}
                <ArrowRightIcon className="text-primary" />
              </a>
            </SheetClose>
          ))}
        </nav>
        <div className="px-6 pb-10">
          <TombolWa pesan={PESAN.umum} className="w-full">
            Ngobrol lewat WhatsApp
          </TombolWa>
        </div>
      </SheetContent>
    </Sheet>
  )
}
