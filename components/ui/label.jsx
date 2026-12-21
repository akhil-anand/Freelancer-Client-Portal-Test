"use client"

import { Label as Primitive } from "radix-ui"
import { cn } from "@/lib/utils"

export function Label({ className, ...props }) {
  return <Primitive.Root data-slot="label" className={cn("text-sm font-bold peer-disabled:opacity-50",className)} {...props}/>
}
