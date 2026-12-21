import {cn} from "@/lib/utils"
export function Textarea({className,...props}){
  return <textarea data-slot="textarea" className={cn("min-h-24 w-full rounded-xl border border-border p-3 text-sm",className)} {...props}/>
}
