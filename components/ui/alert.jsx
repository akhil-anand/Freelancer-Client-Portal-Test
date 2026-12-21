import { cn } from "@/lib/utils"

export function Alert({className,...props}) {
  return <div role="alert" data-slot="alert" className={cn("rounded-xl border border-border bg-white p-4 text-sm",className)} {...props}/>
}
