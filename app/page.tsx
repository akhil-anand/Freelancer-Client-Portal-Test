"use client"

import {useState} from "react"
import {Provider} from "react-redux"
import {createPortalStore} from "@/features/portal/store"
import {Toaster} from "@/components/ui/sonner"
import Dashboard from "./Dashboard"

export default function Home(){
  const [store]=useState(createPortalStore)
  return <Provider store={store}>
    <Dashboard/>
    <Toaster position="top-center" richColors/>
  </Provider>
}
