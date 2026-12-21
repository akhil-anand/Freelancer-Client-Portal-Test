import { Slot } from "radix-ui"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-xl text-sm font-extrabold transition hover:brightness-95 active:scale-95 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4.5",
  {variants:{
    variant:{
      default:"bg-primary text-primary-foreground",
      outline:"bg-white border border-border",
      ghost:"hover:bg-muted",
      destructive:"bg-rose-50 text-rose-800"
    },
    size:{default:"h-11 px-5",icon:"size-11"}
  },defaultVariants:{variant:"default",size:"default"}}
)
export function Button({asChild,variant,size,className,...props}) {
  const Comp = asChild ? Slot.Root : "button"
  return <Comp data-slot="button" className={cn(buttonVariants({variant,size,className}))} {...props}/>
}
