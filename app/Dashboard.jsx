"use client"

import {useEffect,useState} from "react"
import ProductTour from "./ProductTour"
import {Asterisk,ArrowUpRight,Check,ChevronRight,Clock3,Layers,LayoutDashboard,MessagesSquare,CalendarDays} from "lucide-react"
import {usePortal} from "@/features/portal/facade"
import {Button} from "@/components/ui/button"
import {Badge} from "@/components/ui/badge"
import {Card} from "@/components/ui/card"
import {Dialog,DialogContent} from "@/components/ui/dialog"
import {Progress} from "@/components/ui/progress"
import {Select,SelectTrigger,SelectValue,SelectContent,SelectItem} from "@/components/ui/select"
import {Skeleton} from "@/components/ui/skeleton"
import {Alert} from "@/components/ui/alert"
import {Artwork} from "./Artwork"
import {Review} from "./Review"

const tabs=["Overview","Deliverables","Activity"]
const icons=[LayoutDashboard,Layers,MessagesSquare]
const formatter=new Intl.DateTimeFormat("en",{month:"short",day:"numeric",year:"numeric"})
const date=t=>formatter.format(t)
function calendarDay(t){
  const d=new Date(t)
  return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
}
function Timeline({items,open}){
  const [today,setToday]=useState(()=>calendarDay(Date.now()))
  useEffect(()=>{
    const refresh=()=>setToday(calendarDay(Date.now()))
    const timer=setInterval(refresh,60000)
    window.addEventListener("focus",refresh)
    return ()=>{clearInterval(timer);window.removeEventListener("focus",refresh)}
  },[])
  return <ol className="timeline" aria-label="Milestones in deadline order">
    {items.map((d,i)=>{
      const days=calendarDay(d.due)-today
      const done=d.status==="Approved"
      const deadline=done||days>3?"":days<0?"Overdue":days===0?"Today":days===1?"Tomorrow":"In "+days+" days"
      return <li key={d.id} data-complete={done}>
        <Button variant="ghost" className="milestone" onClick={()=>open(d.id)}>
          <span className="step" data-status={d.status}>{done?<Check/>:i+1}</span>
          <span><strong>{d.title}</strong><small>Due {date(d.due)}
            {deadline && <span className={days<0?"font-bold text-red-700":"font-bold text-amber-800"}> · {deadline}</span>}
          </small></span>
          <Tag item={d}/><ChevronRight className="text-stone-400"/>
        </Button>
      </li>
    })}
  </ol>
}
function Tag({item}){
  return <Badge className="tag" data-status={item.status}>{item.status}</Badge>
}

export default function Dashboard(){
  const portal=usePortal()
  if(!portal.ready) return <main className="wrap py-10" role="status">
    <span className="sr-only">Loading workspace</span>
    <Skeleton className="h-32"/><Skeleton className="mt-6 h-96"/>
  </main>
  if(!portal.project) return <Alert>No projects assigned to this account.</Alert>
  return <Workspace key={portal.account.id+portal.project.id} portal={portal}/>
}

function Workspace({portal}){
  const {account,accounts,projects,project,items,activity,progress,approved}=portal
  const [tab,select]=useState(0)
  const [current,open]=useState(null)
  const active=items.find(d=>d.id===current)
  const featured=items.find(d=>portal.can(d,"approve") || (portal.can(d,"submit") && d.status==="Changes requested"))
    || items.find(d=>portal.can(d,"submit")) || items.find(d=>d.status!=="Approved") || items.at(-1)
  const people=accounts.filter(a=>a.id===project.client||a.id===project.designer)
  const isDesigner=account.role==="Freelancer"
  return <>
    <header className="border-b border-border bg-white">
      <div className="wrap flex items-center justify-between gap-3 py-4">
        <div className="flex items-center gap-2 font-bold tracking-tight text-xl">
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-[#d7ff83]"><Asterisk size={34} strokeWidth={3}/></span>
          Studio Desk
        </div>
        <ProductTour designer={isDesigner} tab={tab} select={select}/>
        <div data-tour="account" className="flex items-center gap-3">
          <span className="hidden text-sm text-stone-500 lg:inline">Demo account</span>
          <Select value={account.id} onValueChange={portal.switchAccount}>
            <SelectTrigger aria-label="Switch demo account" className="w-auto gap-3 text-sm">
              <span className="avatar">{account.initials}</span><SelectValue/>
            </SelectTrigger>
            <SelectContent>{accounts.map(a=><SelectItem key={a.id} value={a.id}>{a.name} · {a.role}</SelectItem>)}</SelectContent>
          </Select>
        </div>
      </div>
    </header>
    <main className="wrap pb-14">
      {portal.warning && <Alert className="mt-4">{portal.warning}</Alert>}
      <section className="flex flex-wrap items-center justify-between gap-5 pt-9 pb-7">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-stone-600">
            <span className="size-3 rounded-sm" style={{background:project.color}}/>{project.brand} <ChevronRight size={14}/> Client portal
          </div>
          <h1>{project.name}</h1>
        </div>
        <div data-tour="project" className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-stone-600">Project</span>
          <Select value={project.id} onValueChange={portal.selectProject}>
            <SelectTrigger aria-label="Switch project" className="w-auto max-w-full text-sm font-semibold"><SelectValue/></SelectTrigger>
            <SelectContent>{projects.map(p=><SelectItem key={p.id} value={p.id}>{p.brand} · {p.name}</SelectItem>)}</SelectContent>
          </Select>
        </div>
      </section>
      <Card className="summary" data-tour="progress">
        <div>
          <div className="mb-3 flex justify-between gap-2"><strong>Project progress</strong><strong>{progress}%</strong></div>
          <Progress value={progress} aria-label="Approved milestones"/>
          <p>{approved} of {items.length} milestones approved</p>
        </div>
        <div>
          <span className="flex items-center gap-2 text-sm"><CalendarDays size={17}/>Target completion</span>
          <strong className="mt-2 block text-xl">{date(items.at(-1).due)}</strong>
        </div>
        <div>
          <span className="text-sm">Project team</span>
          <div className="mt-2 flex flex-wrap gap-3">
            {people.map(a=><span key={a.id} className="flex items-center gap-2 text-sm" title={a.role}>
              <span className="avatar">{a.initials}</span>{a.name.split(" ")[0]}
            </span>)}
          </div>
        </div>
      </Card>
      <nav className="my-6 flex gap-5 border-b border-border" aria-label="Project views">
        {tabs.map((title,i)=>{
          const Icon=icons[i]
          return <Button key={title} aria-current={tab===i?"page":undefined} variant="ghost" onClick={()=>select(i)}>
            <Icon className="max-sm:hidden"/>{title}
          </Button>
        })}
      </nav>
      <section key={tab} className="enter">
        {tab===0 && <div className="grid items-start gap-5 lg:grid-cols-[1.05fr_1fr]">
          <Card className="panel">
            <div data-tour="timeline" className="mb-3 flex flex-wrap items-center justify-between gap-1"><h2>Milestone timeline</h2><span className="text-sm text-stone-500">{approved}/{items.length} complete</span></div>
            <Timeline items={items} open={open}/>
          </Card>
          <Card className="panel">
            <div className="mb-4 flex items-center justify-between"><h2>{featured.status==="Approved"?"Final delivery":"Current deliverable"}</h2><Tag item={featured}/></div>
            {featured.version>0?<Artwork item={featured} project={project}/>:<div className="placeholder"><Clock3/>Awaiting the first upload</div>}
            <div data-tour="review" className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div><strong>{featured.title}</strong><small>{featured.version?"Version "+featured.version+" · ":""}Due {date(featured.due)}</small></div>
              <Button onClick={()=>open(featured.id)}>{portal.can(featured,"submit")?"Submit work":portal.can(featured,"approve")?"Review work":"View details"}<ArrowUpRight/></Button>
            </div>
          </Card>
        </div>}
        {tab===1 && <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((d,i)=><Card className="panel" key={d.id}>
            {d.version?<Artwork project={project} item={d}/>:<div className="placeholder"><Clock3/>Awaiting submission</div>}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><strong>{d.title}</strong><Tag item={d}/></div>
            <small>{d.version?"Version "+d.version+" · ":""}Due {date(d.due)}</small>
            <Button data-tour={i===0?"files":undefined} variant="outline" className="mt-4 w-full" onClick={()=>open(d.id)}>{portal.can(d,"submit")?"Submit work":"Open details"}<ArrowUpRight/></Button>
          </Card>)}
        </div>}
        {tab!==1 && <Card className="panel mt-5">
          <div data-tour="activity" className="mb-3 flex items-center justify-between">
            <h2>{tab===0?"Recent activity":"Project activity"}</h2>
            {tab===0 && <Button variant="ghost" onClick={()=>select(2)}>View all<ChevronRight/></Button>}
          </div>
          <ol>{activity.slice(0,tab===0?3:activity.length).map((a,i)=><li key={i}>
            <Button variant="ghost" className="event" onClick={()=>open(a.item)}>
              <span className="avatar">{a.person.initials}</span>
              <span className="min-w-0"><strong>{a.person.name}</strong> · {a.action} · {a.title} v{a.version}
                {a.text && <small className="truncate">{a.text}</small>}</span>
              <small>{date(a.time)}</small>
            </Button>
          </li>)}</ol>
        </Card>}
      </section>
      <footer className="mt-6 text-center text-xs text-stone-600">Local demo · {isDesigner?"Freelancer view":"Client view"} · Switch accounts in the header to try another role. Data stays in this browser.</footer>
    </main>
    <Dialog open={!!active} onOpenChange={value=>{if(!value)open(null)}}>
      {active && <DialogContent><Review key={active.id+":"+active.version+active.status} portal={portal} item={active} close={()=>open(null)}/></DialogContent>}
    </Dialog>
  </>
}
