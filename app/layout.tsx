import type {Metadata} from "next"
import "@fontsource-variable/dm-sans"
import "./globals.css"

export const metadata:Metadata={
  title:"Studio Desk · Freelancer Client Portal",
  description:"Follow milestones, review deliverables and share feedback."
}
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>{children}</body></html>
}
