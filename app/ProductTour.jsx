"use client"

import {useLayoutEffect,useRef,useState} from "react"
import {Dialog} from "radix-ui"
import {ArrowLeft,ArrowRight,Compass,Check} from "lucide-react"
import {Button} from "@/components/ui/button"
import {Progress} from "@/components/ui/progress"

function stepsFor(designer){
  return [
    ["account",0,"Switch demo accounts","Try Mia or Noah to review client work. Choose Alex to submit designs. Your projects stay in this browser."],
    ["project",0,"Choose a project",designer
      ?"Switch between all three assignments. Each project keeps its own files and feedback."
      :"This menu lists only projects assigned to your client account."],
    ["progress",0,"Check progress","Each approved milestone moves the progress bar. The target date is the last scheduled deadline."],
    ["timeline",0,"Plan the next step","The timeline shows each deadline and flags overdue work. Open any milestone to inspect its version history."],
    ["review",0,designer?"Submit a revision":"Review the current version",designer
      ?"Open work marked Upcoming or Changes requested. Attach an image, add a note and submit it for client review."
      :"Open a deliverable marked In review. Leave a comment, request changes with a note, or confirm approval to complete the milestone."],
    ["files",1,"Browse all deliverables","Open any card to see its current artwork, notes and decisions. Each new submission gets a version number."],
    ["activity",2,"Follow the conversation","The newest updates appear first. Choose any event to open its deliverable. You can replay this tour from the header."]
  ]
}

function Guide({step,index,total,move,finish}){
  const panel=useRef(null)
  const outline=useRef(null)
  const [target,,title,description]=step
  useLayoutEffect(()=>{
    const node=document.querySelector('[data-tour="'+target+'"]')
    const box=panel.current
    const ring=outline.current
    if(!node || !box || !ring) return
    const position=()=>{
      const rect=node.getBoundingClientRect()
      const w=window.innerWidth,h=window.innerHeight
      const top=Math.max(6,rect.top-5)
      const bottom=Math.min(h-6,rect.bottom+5)
      Object.assign(ring.style,{
        left:rect.left-5+"px",top:top+"px",width:rect.width+10+"px",height:Math.max(0,bottom-top)+"px"
      })
      const height=box.offsetHeight
      const width=box.offsetWidth
      const left=Math.max(12,Math.min(w-width-12,rect.left+(rect.width-width)/2))
      const above=top-height-14
      const y=bottom+height+26<=h ? bottom+14 : above>=12 ? above :
        rect.top+rect.height/2<h/2 ? h-height-12 : 12
      Object.assign(box.style,{left:left+"px",top:y+"px"})
    }
    const free=window.innerHeight-box.offsetHeight-node.offsetHeight
    const inset=Math.max(14,free/2)
    window.scrollBy({top:node.getBoundingClientRect().top-inset,behavior:"instant"})
    position()
    const observer=new ResizeObserver(position)
    observer.observe(node)
    observer.observe(box)
    window.addEventListener("scroll",position,true)
    window.addEventListener("resize",position)
    return ()=>{
      observer.disconnect()
      window.removeEventListener("scroll",position,true)
      window.removeEventListener("resize",position)
    }
  },[target])
  return <>
    <Dialog.Overlay className="fixed inset-0 z-[70] overflow-hidden">
      <div ref={outline} className="tour-ring"/>
    </Dialog.Overlay>
    <Dialog.Content ref={panel} className="tour-box"
      onKeyDown={e=>{
        if(e.key==="ArrowRight" && index<total-1) move(index+1)
        if(e.key==="ArrowLeft" && index>0) move(index-1)
      }}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-stone-600">Studio Desk · {index+1} / {total}</span>
        <Button variant="ghost" className="h-8 px-2 text-xs" onClick={finish}>Skip tour</Button>
      </div>
      <Progress value={(index+1)/total*100} aria-label="Tour progress"/>
      <div aria-live="polite" aria-atomic="true">
        <Dialog.Title className="mt-4 text-xl font-bold">{title}</Dialog.Title>
        <Dialog.Description className="mt-2 text-sm leading-6 text-stone-600">{description}</Dialog.Description>
      </div>
      <div className="mt-5 flex justify-between">
        <Button variant="outline" disabled={!index} onClick={()=>move(index-1)}><ArrowLeft/>Back</Button>
        <Button onClick={()=>index===total-1?finish():move(index+1)}>
          {index===total-1?<>Finish<Check/></>:<>Next<ArrowRight/></>}
        </Button>
      </div>
    </Dialog.Content>
  </>
}

export default function ProductTour({designer,tab,select}){
  const [index,setIndex]=useState(null)
  const start=useRef({tab:0,y:0})
  const steps=stepsFor(designer)
  function move(i){
    select(steps[i][1])
    setIndex(i)
  }
  function finish(){
    select(start.current.tab)
    setIndex(null)
    requestAnimationFrame(()=>window.scrollTo({top:start.current.y,behavior:"instant"}))
  }
  return <Dialog.Root open={index!==null} onOpenChange={open=>{
    if(!open) return finish()
    start.current={tab,y:window.scrollY}
    move(0)
  }}>
    <Dialog.Trigger asChild>
      <Button variant="outline" className="tour-launch"><Compass/>Take a tour</Button>
    </Dialog.Trigger>
    <Dialog.Portal>
      {index!==null && <Guide step={steps[index]} index={index} total={steps.length} move={move} finish={finish}/>}
    </Dialog.Portal>
  </Dialog.Root>
}
