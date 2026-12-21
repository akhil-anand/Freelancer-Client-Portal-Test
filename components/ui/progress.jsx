"use client"
import {Progress as Primitive} from "radix-ui"
export function Progress({value,...props}){
  return <Primitive.Root data-slot="progress" className="h-2 overflow-hidden rounded-full bg-muted" value={value} {...props}>
    <Primitive.Indicator className="size-full rounded-full bg-primary transition-transform duration-500" style={{transform:"translateX(-"+(100-value)+"%)"}}/>
  </Primitive.Root>
}
