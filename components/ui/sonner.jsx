"use client"

import { Toaster as Sonner } from "sonner"
import { CircleCheck, CircleAlert, TriangleAlert } from "lucide-react"

export function Toaster(props) {
  return <Sonner className="toaster group" theme="light"
    icons={{success:<CircleCheck size={18}/>,error:<CircleAlert size={18}/>,warning:<TriangleAlert size={18}/>}}
    style={{"--normal-bg":"white","--normal-text":"#253f32","--normal-border":"var(--color-border)","--border-radius":"14px"}}
    {...props}/>
}
