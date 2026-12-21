"use client"

import { Dialog as Primitive } from "radix-ui"
import { X } from "lucide-react"
import { Button } from "./button"

export const Dialog = Primitive.Root
export const DialogTitle = Primitive.Title
export const DialogDescription = Primitive.Description
export function DialogContent({children}) {
  return <Primitive.Portal>
    <Primitive.Overlay className="fixed inset-0 z-40 bg-[#23342655] backdrop-blur-sm"/>
    <Primitive.Content className="sheet fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[95dvh] max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 sm:inset-y-0 sm:my-auto sm:h-fit sm:rounded-3xl sm:p-6">
      {children}
      <Primitive.Close asChild><Button type="button" variant="ghost" size="icon" className="absolute right-3 top-3" aria-label="Close"><X/></Button></Primitive.Close>
    </Primitive.Content>
  </Primitive.Portal>
}
