import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { accounts, allowed, projectsFor, type Command, type Project } from "./model"

export type PortalState = {projects:Project[]; user:string; project:string; ready:boolean; warning:string}
export type Mutation = {
  project:string; user:string; item:string; version:number; command:Command; text:string; time:number; image?:string
}
const initialState:PortalState = {projects:[],user:"mia",project:"",ready:false,warning:""}
const slice = createSlice({
  name:"portal",initialState,
  reducers:{
    load(state,{payload}:PayloadAction<{projects:Project[];user:string;warning:string}>){
      state.projects=payload.projects
      state.user=accounts.some(a=>a.id===payload.user)?payload.user:"mia"
      const visible=projectsFor(state.projects,state.user)
      state.project=visible.find(p=>p.id===state.project)?.id ?? visible[0]?.id ?? ""
      state.warning=payload.warning
      state.ready=true
    },
    switchAccount(state,{payload}:PayloadAction<string>){
      const first=projectsFor(state.projects,payload)[0]
      if(!first || !accounts.some(a=>a.id===payload)) return
      state.user=payload
      state.project=first.id
    },
    selectProject(state,{payload}:PayloadAction<string>){
      if(projectsFor(state.projects,state.user).some(p=>p.id===payload)) state.project=payload
    },
    apply(state:PortalState,{payload:m}:PayloadAction<Mutation>){
      if(m.user!==state.user || m.project!==state.project) return
      const p=state.projects.find(p=>p.id===m.project)
      const d=p?.deliveries.find(d=>d.id===m.item)
      if(!p || !d || m.version!==d.version || !allowed(p,d,m.user,m.command)) return
      const text=m.text.trim()
      if(text.length>1000 || (!text && m.command!=="approve")) return
      if(m.command==="submit"){
        if(!m.image || !/^data:image\/(png|jpeg|webp);base64,/.test(m.image)) return
        d.image=m.image
        d.status="In review"
        d.version++
      }
      if(m.command==="approve") d.status="Approved"
      if(m.command==="request") d.status="Changes requested"
      const action={approve:"Approved",comment:"Commented",request:"Requested changes",submit:"Submitted"}[m.command]
      d.history.push({author:m.user,version:d.version,time:m.time,text,action})
    }
  }
})
export const actions=slice.actions
export const reducer=slice.reducer
export function createPortalStore(){
  return configureStore({reducer})
}
export type PortalStore=ReturnType<typeof createPortalStore>
