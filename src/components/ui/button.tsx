import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/*
  Varian tombol mengikuti palet logo — hover tetap di hue biru yang sama,
  tidak pernah "terbalik" ke hitam/putih.
  - default     : biru tua logo, teks putih (CTA utama di latar terang)
  - soft        : tint biru, teks biru tua (aksi sekunder di latar terang)
  - inverse     : biru muda logo, teks navy (CTA utama di latar gelap)
  - inverseSoft : biru muda transparan, teks biru muda (aksi sekunder di latar gelap)
*/
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-xl border border-transparent bg-clip-padding font-semibold whitespace-nowrap transition-[background-color,color,transform,box-shadow,border-color] duration-200 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/60 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-kobalt text-white shadow-[0_8px_24px_-12px_rgb(35_100_170/0.8)] hover:bg-kobalt-tua",
        soft: "bg-kertas-2 text-kobalt-tua hover:bg-langit-muda/70",
        inverse:
          "bg-langit text-tinta shadow-[0_8px_24px_-12px_rgb(63_167_219/0.7)] hover:bg-[#6bbde6]",
        inverseSoft: "bg-langit/15 text-langit-muda hover:bg-langit/25",
        light:
          "bg-white text-kobalt-tua shadow-[0_8px_24px_-12px_rgb(10_31_56/0.5)] hover:bg-kertas-2",
        lightSoft: "bg-white/12 text-white hover:bg-white/20",
        outline:
          "border-garis bg-white text-kobalt-tua hover:border-langit hover:bg-kertas-2",
        ghost: "text-tinta-2 hover:bg-kertas-2 hover:text-tinta",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:ring-destructive/20",
        link: "text-kobalt underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 gap-2 px-4 text-sm",
        xs: "h-7 gap-1 rounded-lg px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 gap-1.5 rounded-lg px-3 text-sm [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 px-5 text-[0.95rem]",
        xl: "h-14 gap-2.5 rounded-2xl px-6 text-base [&_svg:not([class*='size-'])]:size-5",
        icon: "size-10",
        "icon-xs": "size-7 rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9 rounded-lg",
        "icon-lg": "size-11",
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
