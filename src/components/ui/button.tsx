import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "group relative justify-between overflow-hidden rounded-full bg-primary text-primary-foreground duration-600 hover:text-foreground",
        link: "relative border-b-[1.5px] after:absolute after:inset-x-0 after:-inset-y-1.5 border-primary text-primary hover:border-accent",
        ghost: "justify-center rounded-full hover:bg-secondary",
      },
      size: {
        default: "h-[3em] gap-2.5 pl-4.5 text-[0.9375rem] font-semibold lg:gap-3.25 lg:pl-6 lg:text-label",
        sm: "h-12 gap-3 pl-5 text-base font-semibold",
        link: "py-1 text-utama font-semibold lg:pt-2 lg:pb-1.5 lg:text-label",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
