export const accounts = [
  {id:"mia",name:"Mia Chen",role:"Client",initials:"MC"},
  {id:"noah",name:"Noah Patel",role:"Client",initials:"NP"},
  {id:"alex",name:"Alex Morgan",role:"Freelancer",initials:"AM"}
] as const

export type Status = "Approved" | "In review" | "Changes requested" | "Upcoming"
export type Activity = {author:string; action:string; text:string; time:number; version:number}
export type Delivery = {
  id:string; title:string; due:number; status:Status; version:number
  image?:string; history:Activity[]
}
export type Project = {
  id:string; name:string; brand:string; client:string; designer:string
  color:string; deliveries:Delivery[]
}
export function projectsFor(projects:Project[], user:string){
  return projects.filter(p=>p.client===user || p.designer===user)
}
export type Command = "comment"|"approve"|"request"|"submit"
export function allowed(project:Project, item:Delivery, user:string, command:Command){
  if(!project.deliveries.some(d=>d.id===item.id)) return false
  const client = project.client===user
  const designer = project.designer===user
  if(command==="comment") return (client||designer) && item.status!=="Upcoming"
  if(command==="submit") return designer && ["Upcoming","Changes requested"].includes(item.status)
  return client && item.status==="In review" && (command==="approve"||command==="request")
}

export function seed(now:number):Project[]{
  const day = 86400000
  function project(id:string,brand:string,name:string,client:string,color:string,completed:number,titles:string[]):Project{
    return {id,brand,name,client,color,designer:"alex",deliveries:titles.map((title,i)=>{
      const due = now+(2+7*(i-completed))*day
      const status = i<completed?"Approved":i===completed?"In review":"Upcoming"
      const history:Activity[] = []
      if(i<=completed) history.push({author:"alex",action:"Submitted",version:1,time:due-3*day,
        text:i===completed?"The latest concept is ready. Please review the typography and color balance.":"First concept ready for review."})
      if(i<completed) history.push({author:client,action:"Approved",version:1,time:due-day,text:"Looks good. Let’s move forward."})
      return {id:id+"-"+i,title,due,status,version:history.length?1:0,history}
    })}
  }
  return [
    project("forma","Forma","Brand identity","mia","#fc985c",2,["Visual direction","Logo exploration","Brand guidelines","Packaging artwork","Launch assets"]),
    project("field","Fieldwork","Web campaign","mia","#a8d6b1",1,["Art direction","Homepage concept","Mobile layout","Social banners"]),
    project("orbit","Orbit","Product launch","noah","#c1b4fb",1,["Concept board","Campaign poster","Digital ads","Final artwork"])
  ]
}
