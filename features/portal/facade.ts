"use client"

import {useEffect,useMemo} from "react"
import {shallowEqual,useSelector,useStore} from "react-redux"
import {toast} from "sonner"
import {accounts,allowed,projectsFor,seed,type Command,type Project,type Delivery} from "./model"
import {actions,reducer,type PortalState,type PortalStore} from "./store"

const key="client-portal:projects:v1"
const session="client-portal:account"
const usePortalStore=useStore.withTypes<PortalStore>()
// Keep the comparison value outside Redux so subscriptions never duplicate image data.
const snapshots=new WeakMap<PortalStore,string>()
function restore(store:PortalStore,first=false){
  const current=store.getState()
  try {
    const raw=localStorage.getItem(key)
    const projects:Project[]=raw ? JSON.parse(raw) : seed(Date.now())
    if(!Array.isArray(projects) || !projects.length || projects.some(p=>!p.deliveries?.length)) throw Error()
    const snapshot=raw || JSON.stringify(projects)
    if(!raw) localStorage.setItem(key,snapshot)
    snapshots.set(store,snapshot)
    const user=first ? localStorage.getItem(session)||"mia" : current.user
    store.dispatch(actions.load({projects,user,warning:""}))
  } catch {
    store.dispatch(actions.load({projects:current.ready?current.projects:seed(Date.now()),user:current.user,
      warning:"Browser storage unavailable. Changes will only last in this tab."}))
  }
}

export function usePortal(){
  const store=usePortalStore()
  const state=useSelector((s:PortalState)=>({
    user:s.user,project:s.project,ready:s.ready,warning:s.warning,
    projects:s.projects
  }),shallowEqual)
  useEffect(()=>{
    restore(store,true)
    function sync(e:StorageEvent){ if(e.key===key || e.key===null) restore(store) }
    window.addEventListener("storage",sync)
    return ()=>window.removeEventListener("storage",sync)
  },[store])

  const account=accounts.find(a=>a.id===state.user) || accounts[0]
  const projects=useMemo(()=>projectsFor(state.projects,state.user),[state.projects,state.user])
  const project=projects.find(p=>p.id===state.project)
  const items=project?.deliveries || []
  const approved=items.filter(d=>d.status==="Approved").length
  const activity=useMemo(()=>(project?.deliveries ?? []).flatMap(d=>d.history.map(event=>({...event,item:d.id,title:d.title,
    person:accounts.find(a=>a.id===event.author)}))).sort((a,b)=>b.time-a.time),[project])

  function switchAccount(id:string){
    store.dispatch(actions.switchAccount(id))
    try {localStorage.setItem(session,store.getState().user)}
    catch {toast.warning("Account selection is temporary.")}
  }
  function can(item:Delivery,command:Command){
    return !!project && allowed(project,item,state.user,command)
  }
  function perform(item:Delivery,command:Command,text="",image?:string){
    const current=store.getState()
    const action=actions.apply({item:item.id,project:state.project,user:state.user,
      version:item.version,command,text,image,time:Date.now()})
    const next=reducer(current,action)
    if(next===current){
      toast.error("This action is unavailable. Check the current version and your account.")
      return false
    }
    if(!current.warning){
      try {
        if(localStorage.getItem(key)!==snapshots.get(store)){
          restore(store)
          toast.warning("The project changed in another tab. Review the latest version first.")
          return false
        }
        const snapshot=JSON.stringify(next.projects)
        localStorage.setItem(key,snapshot)
        snapshots.set(store,snapshot)
      } catch {
        toast.error("Unable to save. Check browser storage or use a smaller image.")
        return false
      }
    }
    store.dispatch(action)
    toast.success({comment:"Feedback posted",submit:"Submitted for review",request:"Changes requested",approve:"Deliverable approved"}[command])
    return true
  }
  return {ready:state.ready,warning:state.warning,account,accounts,projects,project,items,approved,activity,
    progress:items.length?Math.round(approved/items.length*100):0,
    can,perform,switchAccount,selectProject:(id:string)=>store.dispatch(actions.selectProject(id))}
}
