import { cn } from "@/lib/utils"

export function Input({ className, type, ...props }) {
  return <input type={type} data-slot="input" className={cn(
    "flex h-12 w-full min-w-0 rounded-xl border border-border bg-white px-3 text-base transition-shadow placeholder:text-neutral-500 disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-primary/20",
    className
  )} {...props}/>
}
