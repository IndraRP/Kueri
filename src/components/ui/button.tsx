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
          "justify-between rounded-l-[3px] rounded-r-[30px] bg-primary text-primary-foreground hover:bg-primary/90",
        link: "relative border-b-[1.5px] after:absolute after:inset-x-0 after:-inset-y-1.5 border-primary text-primary hover:border-accent",
        ghost: "justify-center rounded-full hover:bg-secondary",
      },
      size: {
        default: "h-15 gap-5 pr-2 pl-6 text-label",
        sm: "h-12 gap-4 pr-[6.4px] pl-[19.2px] text-base font-semibold",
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
