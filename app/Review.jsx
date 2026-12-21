import {useState} from "react"
import {Check,Send,Upload,MessageSquare} from "lucide-react"
import {Button} from "@/components/ui/button"
import {Label} from "@/components/ui/label"
import {Textarea} from "@/components/ui/textarea"
import {Input} from "@/components/ui/input"
import {DialogTitle,DialogDescription} from "@/components/ui/dialog"
import {Alert} from "@/components/ui/alert"
import {Artwork} from "./Artwork"

export function Review({portal,item,close}){
  const [text,write]=useState("")
  const [image,attach]=useState("")
  const [error,fail]=useState("")
  const [busy,setBusy]=useState(false)
  const [confirm,setConfirm]=useState(false)
  const {can,perform,project,activity}=portal
  const submit=can(item,"submit")
  const approve=can(item,"approve")
  async function upload(e){
    const file=e.target.files?.[0]
    if(!file) return
    e.target.value=""
    setBusy(true)
    attach("")
    fail("")
    try{
      if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>1500000) throw Error()
      const bitmap=await createImageBitmap(file)
      bitmap.close()
      const reader=new FileReader()
      reader.onload=()=>{attach(reader.result);setBusy(false)}
      reader.onerror=()=>{fail("Unable to read this file.");setBusy(false)}
      reader.readAsDataURL(file)
    }catch{
      fail("Choose a JPEG, PNG or WebP up to 1.5 MB.")
      setBusy(false)
    }
  }
  function send(command){
    if(command!=="approve"&&!text.trim()) return fail("Write a note first.")
    if(!perform(item,command,text,command==="submit"?image:undefined)) return
    write("")
    fail("")
    if(command!=="comment") close()
  }
  return <>
    <DialogTitle className="pr-8 text-2xl font-bold tracking-tight">{item.title}</DialogTitle>
    <DialogDescription className="mb-4 text-sm text-stone-600">{project.brand} · {item.status} {item.version>0 && " · Version "+item.version}</DialogDescription>
    {item.version>0 && <Artwork project={project} item={item}/>}
    {confirm ? <Alert className="mt-4 space-y-3">
      <strong>Approve version {item.version}?</strong>
      <p>This completes the milestone and records your approval in the project history.</p>
      <div className="flex gap-2">
        <Button variant="outline" onClick={()=>setConfirm(false)}>Go back</Button>
        <Button onClick={()=>send("approve")}>Confirm approval</Button>
      </div>
    </Alert> : <div className="mt-5 grid gap-3">
      {submit && <>
        <Label htmlFor="asset">Upload {item.version?"a revision":"a deliverable"} · JPEG, PNG or WebP up to 1.5 MB</Label>
        <Input type="file" id="asset" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={upload} className="h-auto py-2 text-sm file:mr-3 file:font-semibold"/>
        {image && <div><span className="text-sm">New version preview</span><Artwork project={project} item={{...item,image}}/></div>}
      </>}
      {(submit||can(item,"comment")) ? <>
        <Label htmlFor="note">{submit?"Submission note or feedback":"Feedback"}</Label>
        <Textarea id="note" value={text} onChange={e=>write(e.target.value)} maxLength={1000} placeholder="Write a note for the project team…"/>
      </> : <p>The freelancer hasn’t submitted this milestone yet.</p>}
      {error && <Alert>{error}</Alert>}
      <div className="flex flex-wrap gap-2">
        {can(item,"comment") && <Button variant="outline" disabled={!text.trim()||busy||!!image} onClick={()=>send("comment")}><Send/>Comment</Button>}
        {approve && <>
          <Button variant="outline" onClick={()=>send("request")}><MessageSquare/>Request changes</Button>
          <Button onClick={()=>setConfirm(true)}><Check/>Approve</Button>
        </>}
        {submit && <Button disabled={!image||busy} onClick={()=>send("submit")}><Upload/>Submit version {item.version+1}</Button>}
      </div>
    </div>}
    <h3 className="mt-6 border-t border-border pt-4 font-bold">Version history & feedback</h3>
    <ol>{activity.filter(a=>a.item===item.id).map((a,i)=><li className="mt-4 text-sm" key={i}>
      <strong>{a.person.name}</strong> · {a.action} · v{a.version}
      <div className="text-xs text-stone-500">{new Date(a.time).toLocaleString()}</div>
      {a.text && <p className="mt-1 whitespace-pre-wrap break-words">{a.text}</p>}
    </li>)}</ol>
  </>
}
