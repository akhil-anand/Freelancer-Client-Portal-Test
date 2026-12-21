"use client"

import { Select as Primitive } from "radix-ui"
import { Check, ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

export const Select = Primitive.Root
export const SelectValue = Primitive.Value

export function SelectTrigger({ className, children, ...props }) {
  return <Primitive.Trigger data-slot="select-trigger" className={cn(
    "flex h-12 w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-border bg-white px-3 text-base disabled:opacity-50 [&>span]:truncate",className
  )} {...props}>
    {children}
    <Primitive.Icon asChild><ChevronDown className="size-4 shrink-0 opacity-60"/></Primitive.Icon>
  </Primitive.Trigger>
}

export function SelectContent({ className, children, position="popper", ...props }) {
  return <Primitive.Portal>
    <Primitive.Content data-slot="select-content" position={position} sideOffset={5} className={cn(
      "relative z-[70] max-h-[var(--radix-select-content-available-height)] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-xl border border-border bg-white shadow-lg",className
    )} {...props}>
      <Primitive.ScrollUpButton className="flex justify-center"><ChevronUp size={16}/></Primitive.ScrollUpButton>
      <Primitive.Viewport className="p-1">{children}</Primitive.Viewport>
      <Primitive.ScrollDownButton className="flex justify-center"><ChevronDown size={16}/></Primitive.ScrollDownButton>
    </Primitive.Content>
  </Primitive.Portal>
}

export function SelectItem({ className, children, ...props }) {
  return <Primitive.Item data-slot="select-item" className={cn(
    "relative flex cursor-pointer items-center rounded-lg py-2.5 pr-9 pl-3 text-sm outline-none data-[highlighted]:bg-muted data-[disabled]:opacity-50",className
  )} {...props}>
    <Primitive.ItemText>{children}</Primitive.ItemText>
    <Primitive.ItemIndicator className="absolute right-2"><Check size={16}/></Primitive.ItemIndicator>
  </Primitive.Item>
}
