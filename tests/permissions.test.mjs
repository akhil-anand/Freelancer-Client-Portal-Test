import {test} from "node:test"
import assert from "node:assert/strict"
import {allowed, projectsFor, seed} from "../features/portal/model.ts"

const projects=seed(0)
const [forma,,orbit]=projects
const review=forma.deliveries[2]

test("clients only see their own projects",()=>{
  assert.deepEqual(projectsFor(projects,"mia").map(p=>p.id),["forma","field"])
  assert.deepEqual(projectsFor(projects,"noah").map(p=>p.id),["orbit"])
  assert.equal(projectsFor(projects,"alex").length,3)
  assert.equal(projectsFor(projects,"unknown").length,0)
  assert.equal(allowed(orbit,review,"noah","approve"),false)
})

test("only the assigned client can approve or request changes",()=>{
  for(const command of ["approve","request"]){
    assert.equal(allowed(forma,review,"mia",command),true)
    assert.equal(allowed(forma,review,"noah",command),false)
    assert.equal(allowed(forma,review,"alex",command),false)
    assert.equal(allowed(forma,forma.deliveries[0],"mia",command),false)
  }
})

test("a revision needs a new freelancer submission before approval",()=>{
  const revision={...review,status:"Changes requested"}
  assert.equal(allowed(forma,revision,"alex","submit"),true)
  assert.equal(allowed(forma,revision,"mia","submit"),false)
  assert.equal(allowed(forma,revision,"mia","approve"),false)
  assert.equal(allowed(forma,review,"alex","submit"),false)
  assert.equal(allowed(forma,review,"noah","comment"),false)
})
