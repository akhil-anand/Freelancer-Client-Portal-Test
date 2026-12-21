import { cn } from "@/lib/utils"

export function Card({className,...props}) {
  return <div data-slot="card" className={cn("card rounded-3xl border border-border bg-white shadow-xs",className)} {...props}/>
}
