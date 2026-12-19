// Run: BASE=http://localhost:8899 KEY=<test key> node --test tests/api.test.mjs   (empty test data folder only)
import test from 'node:test'
import assert from 'node:assert/strict'
const BASE=process.env.BASE, KEY=process.env.KEY
const call=async(what,body,key,extra={})=>{
  const r=await fetch(`${BASE}/api.php?do=${what}`,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(key?{'X-Host-Key':key}:{}),...extra},body:body&&JSON.stringify(body)})
  const text=await r.text();let json;try{json=JSON.parse(text)}catch{json=text}
  return {status:r.status,json}}
const host=async()=>(await call('host',null,KEY)).json
const guest=(name,phone,reply='Yes',count=2)=>call('rsvp',{name,phone,reply,count})
const JPG='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAAIAAgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCjRRRXvGx//9k='

test('same number typed three ways is one guest, and the reply changes',async()=>{
  assert.equal((await guest('Ama','024 000 0001','Maybe',2)).json.updated,false)
  assert.equal((await guest('Ama','+233 24 000 0001','Yes',3)).json.updated,true)
  assert.equal((await guest('Ama','233240000001','Yes',4)).json.updated,true)
  const g=(await host()).guest.filter(x=>x.phone==='+233240000001')
  assert.equal(g.length,1);assert.equal(g[0].reply,'Yes');assert.equal(g[0].count,4)})
test('not attending counts as zero people',async()=>{
  await guest('Yaw','0240000002','No',5)
  assert.equal((await host()).guest.find(x=>x.name==='Yaw').count,0)})
test('bad replies are refused',async()=>{
  for(const [n,p,r,c] of [['','0240000003','Yes',1],['Kojo','hello','Yes',1],['Kojo','0240000003','Perhaps',1],['Kojo','0240000003','Yes',0],['Kojo','0240000003','Yes',11]])
    assert.equal((await guest(n,p,r,c)).status,400)})
test('guest details need the family key',async()=>{
  for(const k of [undefined,'wrong','']){const r=await call('host',null,k);assert.equal(r.status,403);assert.ok(!JSON.stringify(r.json).includes('Ama'))}
  assert.equal((await call('host',{type:'guest',id:'x',action:'remove'})).status,403)
  assert.ok(!JSON.stringify((await call('state')).json).includes('233'))})
test('blessing shows only after approval; private never shows',async()=>{
  await call('wish',{name:'Esi <b>',msg:'Grow in grace'})
  await call('wish',{name:'Kofi',msg:'A private prayer',private:true})
  assert.equal((await call('state')).json.wish.length,0)
  for(const w of (await host()).wish)await call('host',{type:'wish',id:w.id,action:'approve'},KEY)
  const s=(await call('state')).json.wish
  assert.equal(s.length,1);assert.equal(s[0].msg,'Grow in grace')
  const w=(await host()).wish.find(x=>x.name==='Esi <b>')
  await call('host',{type:'wish',id:w.id,action:'hide'},KEY)
  assert.equal((await call('state')).json.wish.length,0);assert.equal((await host()).wish.length,2)
  assert.equal((await call('host',{type:'guest',id:'x',action:'hide'},KEY)).status,400)})
test('a wisher\'s number is optional, checked, and reaches only the family',async()=>{
  assert.equal((await call('wish',{name:'Abla',msg:'God bless her',phone:'020 777 0001'})).status,200)
  assert.equal((await call('wish',{name:'Abla',msg:'x',phone:'hello'})).status,400)
  assert.equal((await call('wish',{name:'Abla',msg:'x',phone:['0207770001']})).status,200)
  const w=(await host()).wish.find(x=>x.msg==='God bless her');assert.equal(w.phone,'+233207770001')
  await call('host',{type:'wish',id:w.id,action:'approve'},KEY)
  const s=(await call('state')).json;assert.deepEqual(s.wish,[{name:'Abla',msg:'God bless her'}]);assert.ok(!JSON.stringify(s).includes('7770001'))
  await call('host',{type:'wish',id:w.id,action:'remove'},KEY)})
test('photo: hidden until approved, removed for good, non-pictures refused',async()=>{
  assert.equal((await call('photo',{src:JPG,name:'Ama <b>'})).status,200)
  const id=(await host()).photo[0].id
  assert.equal((await call('image&id='+id)).status,404)
  assert.equal((await call('image&id='+id,null,KEY)).status,200)
  await call('host',{type:'photo',id,action:'approve'},KEY)
  assert.deepEqual((await call('state')).json.photo,[{id,w:8,h:8,name:'Ama <b>'}])
  assert.equal((await call('image&id='+id)).status,200)
  await call('host',{type:'photo',id,action:'hide'},KEY)
  assert.equal((await call('state')).json.photo.length,0);assert.equal((await call('image&id='+id)).status,404)
  assert.equal((await host()).photo.length,1)
  await call('host',{type:'photo',id,action:'remove'},KEY)
  assert.equal((await call('image&id='+id)).status,404)
  assert.equal((await call('photo',{src:'data:image/jpeg;base64,'+Buffer.from('/9j/<?php echo 1;').toString('base64')})).status,400)
  assert.equal((await call('image&id=../guest')).status,404)})
test('family can remove a guest',async()=>{
  const g=(await host()).guest.find(x=>x.name==='Yaw')
  assert.equal((await call('host',{type:'guest',id:g.id,action:'remove'},KEY)).status,200)
  assert.ok(!(await host()).guest.some(x=>x.name==='Yaw'))})
test('40 guests at the same moment on one network: none blocked, none lost',async()=>{
  const r=await Promise.all(Array.from({length:40},(_,i)=>guest('Crowd '+i,'02411111'+String(i).padStart(2,'0'))))
  assert.ok(r.every(x=>x.status===200))
  assert.equal((await host()).guest.filter(x=>x.name.startsWith('Crowd')).length,40)})
test('odd requests get a clean refusal',async()=>{
  assert.equal((await call('nothing')).status,404)
  assert.equal((await call('rsvp')).status,405)
  const r=await fetch(BASE+'/api.php?do=rsvp',{method:'POST',headers:{'Content-Type':'application/json'},body:'null'});assert.equal(r.status,400)
  const t=await fetch(BASE+'/api.php?do=wish',{method:'POST',headers:{'Content-Type':'text/plain'},body:'{"name":"a","msg":"b"}'});assert.equal(t.status,400)
  assert.equal((await call('rsvp',{name:['x'],phone:{},reply:'Yes',count:1})).status,400)})
