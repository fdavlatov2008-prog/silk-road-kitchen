import { test } from 'node:test'
import assert from 'node:assert/strict'
import { confirmBooking, cancelBooking, kitchenTicket, findFreeTable, startingSlot, arrival } from '../src/model.ts'

const now = Date.parse('2026-12-20T06:00:00Z')
const slot=startingSlot(now), guest={name:'Demo Guest',phone:'+998 00 000 00 00'}
const basket={plov:1,salad:2}
const first=confirmBooking(slot,guest,basket,[],now)
test('Friday dinner yields a single numbered booking with the right kitchen ticket',()=>{
  assert.equal(first.reference,'SR-104')
  assert.equal(first.status,'confirmed')
  assert.equal(first.guests,4)
  assert.equal(first.preOrder.total,75000)
  assert.equal(first.preOrder.startTime,'18:00')
  assert.equal(kitchenTicket(first),'Start at 18:00 · 1 × Plov, 2 × Salad')
})
test('prevent late food, invalid items, missing contact data and full slots',()=>{
  const late=arrival(slot)-119*60000
  assert.throws(()=>confirmBooking(slot,guest,basket,[],late), /two hours/)
  assert.equal(confirmBooking(slot,guest,{},[],late).preOrder,undefined)
  for (const bad of [{plov:0},{plov:0.5},{plov:21},{fake:1}]) assert.throws(()=>confirmBooking(slot,guest,bad,[],now))
  assert.throws(()=>confirmBooking(slot,{...guest,phone:'bad'},basket,[],now))
  assert.throws(()=>confirmBooking(slot,{...guest,name:' '},basket,[],now))
  assert.throws(()=>confirmBooking({...slot,time:'20:00'},guest,{},[],now))
})
test('recover saved data, release cancelled seats and suppress cancelled tickets',()=>{
  const saved=JSON.parse(JSON.stringify([first]))
  assert.equal(findFreeTable(slot,saved,now).number,7)
  const cancelled=cancelBooking(saved,first.reference,now)
  assert.equal(cancelled[0].status,'cancelled')
  assert.equal(kitchenTicket(cancelled[0]),undefined)
  assert.equal(findFreeTable(slot,cancelled,now).number,6)
  assert.equal(cancelBooking(saved,first.reference,arrival(slot))[0].status,'confirmed')
  assert.equal(confirmBooking(slot,guest,basket,cancelled,now).reference,'SR-105')
})
test('no duplicate allocations for an overlapping party',()=>{
  const records=[]
  for (let i=0;i<4;i++) records.push(confirmBooking(slot,guest,{},records,now))
  assert.equal(new Set(records.map(r=>r.table)).size,4)
  assert.throws(()=>confirmBooking(slot,guest,{},records,now))
})
