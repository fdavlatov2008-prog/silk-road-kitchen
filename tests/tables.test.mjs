import { test } from 'node:test'
import assert from 'node:assert/strict'
import { days, dayLabel, startingSlot, findFreeTable, suggestSlot, arrival, canPreorder } from '../src/model.ts'

const now = Date.parse('2026-12-20T14:00+05:00')
const slot = startingSlot(now)
test('dates and the Friday scenario use restaurant time',()=>{
  assert.equal(days(Date.parse('2026-12-19T19:00Z'))[0],'2026-12-20')
  assert.equal(dayLabel(slot.date),'Fri, 25 Dec')
  assert.equal(findFreeTable(slot,[],now).number,6)
  assert.equal(findFreeTable(slot,[],arrival(slot)), undefined)
  for (const guests of [0,9,1.5]) assert.equal(findFreeTable({...slot,guests},[],now),undefined)
})
test('busy Friday proposes a real opening',()=>{
  const busy={...slot,time:'20:00'}
  assert.equal(findFreeTable(busy,[],now),undefined)
  assert.deepEqual(suggestSlot(busy,[],now),slot)
})
test('an overlapping seating blocks a table until it ends or is cancelled',()=>{
  const earlier={...slot,time:'17:30',table:6,status:'confirmed'}
  assert.equal(findFreeTable(slot,[earlier],now).number,7)
  assert.equal(findFreeTable(slot,[{...earlier,time:'17:00'}],now).number,6)
  assert.equal(findFreeTable(slot,[{...earlier,status:'cancelled'}],now).number,6)
})
test('pre-order cutoff includes exactly two hours',()=>{
  assert.equal(canPreorder(slot,arrival(slot)-120*60_000),true)
  assert.equal(canPreorder(slot,arrival(slot)-119*60_000),false)
})
