import { test } from 'node:test'
import assert from 'node:assert/strict'
import {menu, setQuantity, portions, money} from '../src/model.ts'
import {existsSync} from 'node:fs'

test('each menu item has a bundled photo and a unique key',()=>{
  assert.equal(new Set(menu.map(d=>d.id)).size,menu.length)
  for (const dish of menu) assert.ok(existsSync('assets/'+dish.id+'.jpg'))
})
test('change portions and remove without mutating the original',()=>{
  const a=setQuantity({},'plov',1), b=setQuantity(a,'salad',2)
  assert.equal(portions(b),3)
  assert.deepEqual(setQuantity(b,'salad',0),a)
  assert.equal(money(75000),'75 000 UZS')
})
