export type MenuItem = {
  id: string
  name: string
  category: string
  priceUZS: number
  prepMinutes: number
  description: string
}
export const menu: MenuItem[] = [
  { id:'plov', name:'Plov', category:'Mains', priceUZS:45000, prepMinutes:60,
    description:'Tashkent rice with tender beef, yellow carrots, chickpeas, garlic and quail eggs.' },
  { id:'shashlik', name:'Lamb shashlik', category:'Mains', priceUZS:38000, prepMinutes:30,
    description:'Charcoal-grilled lamb skewers served with red onion, herbs and warm flatbread.' },
  { id:'salad', name:'Salad', category:'Sides', priceUZS:15000, prepMinutes:10,
    description:'Our achichuk with ripe tomatoes, cucumber, thinly sliced onion and fresh basil.' },
  { id:'samsa', name:'Samsa', category:'Sides', priceUZS:12000, prepMinutes:35,
    description:'A flaky pastry filled with chopped beef and onions, finished with black cumin.' },
  { id:'tea', name:'Green tea', category:'Drinks', priceUZS:10000, prepMinutes:5,
    description:'A freshly brewed pot of green tea, served with traditional porcelain cups.' },
]
export const categories = [...new Set(menu.map(dish => dish.category))]
export const money = (amount: number) => String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS'
export type Basket = Record<string,number>
export function setQuantity(basket: Basket, id: string, qty: number) {
  const next = { ...basket }
  if (qty <= 0) delete next[id]
  else next[id] = Math.min(20, Math.floor(qty))
  return next
}
export function portions(basket: Basket) {
  return Object.values(basket).reduce((sum, qty) => sum + qty, 0)
}

export type Customer = { name: string, phone: string }
export type Table = { number: number, seats: number }
export type Slot = { date: string, time: string, guests: number }
export type BookingStatus = 'requested' | 'confirmed' | 'cancelled'
export type Booking = Slot & {
  reference: string
  table: number
  customer: Customer
  status: BookingStatus
  preOrder?: PreOrder
}

export const tables: Table[] = [
  {number:1,seats:2}, {number:2,seats:2}, {number:6,seats:4},
  {number:7,seats:4}, {number:8,seats:6}, {number:9,seats:8}
]
const minute = 60_000
const seating = 120 * minute
export const times=Array.from({length:21}, (_,i) =>
  (11 + Math.floor(i/2)) + (i%2 ? ':30' : ':00'))

// Tashkent stays at UTC+5. Phone and browser settings may differ.
export function days(now = Date.now()){
  return Array.from({length:14}, (_,i)=>
    new Date(now+(5+i*24)*60*minute).toISOString().slice(0,10))
}
const dayNames=['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
export function dayLabel(date:string) {
  const d = new Date(date+'T00:00:00Z')
  return dayNames[d.getUTCDay()]+', '+d.getUTCDate()+' '+monthNames[d.getUTCMonth()]
}
export const arrival = (slot:Slot) => Date.parse(slot.date+'T'+slot.time+':00+05:00')
export const canPreorder = (slot:Slot, now=Date.now()) => arrival(slot)-now >= 120*minute

export function startingSlot(now=Date.now()):Slot {
  const date = days(now).find(d=>
    dayLabel(d).startsWith('Fri') && canPreorder({date:d,time:'19:00',guests:4},now))!
  return {date, time:'19:00', guests:4}
}

export function isFree(table:Table, slot:Slot, bookings:Booking[]) {
  // On busy evenings all tables have a standing reservation from 21:00.
  const weekend = ['Fri','Sat'].includes(dayLabel(slot.date).slice(0,3))
  if (weekend && slot.time > '19:00') return false
  return !bookings.some(b=>b.table===table.number && b.status!=='cancelled'
    && Math.abs(arrival(b)-arrival(slot)) < seating)
}
export function findFreeTable(slot:Slot, bookings:Booking[], now=Date.now()) {
  if (!days(now).includes(slot.date) || !times.includes(slot.time) ||
      !Number.isInteger(slot.guests) || slot.guests<1 || arrival(slot)<=now) return undefined
  return tables.find(t=>t.seats>=slot.guests && isFree(t,slot,bookings))
}

export function suggestSlot(slot:Slot, bookings:Booking[], now=Date.now(), food=false) {
  for (const date of days(now).filter(d=>d>=slot.date)){
    const choices=times.map(time=>({...slot,date,time}))
    choices.sort((a,b)=>Math.abs(arrival(a)-arrival(slot))-Math.abs(arrival(b)-arrival(slot)))
    const free=choices.find(s=>(!food || canPreorder(s,now)) && findFreeTable(s,bookings,now))
    if (free) return free
  }
  return undefined
}

export type OrderItem = { id:string, name:string, quantity:number, priceUZS:number, prepMinutes:number }
export type PreOrder = { items:OrderItem[], total:number, startTime:string }

export function orderItems(basket:Basket):OrderItem[] {
  return menu.filter(dish=>basket[dish.id]>0).map(dish=>({
    id:dish.id, name:dish.name, quantity:basket[dish.id],
    priceUZS:dish.priceUZS, prepMinutes:dish.prepMinutes
  }))
}
export const subtotal = (item:OrderItem) => item.quantity * item.priceUZS
export const total = (items:OrderItem[]) => items.reduce((sum,item)=>sum+subtotal(item),0)
export function cookingStartTime(slot:Slot, items:OrderItem[]){
  const maxMinutes = Math.max(0, ...items.map(item=>item.prepMinutes))
  return new Date(arrival(slot)+(300-maxMinutes)*minute).toISOString().slice(11,16)
}
export function confirmBooking(slot:Slot, customer:Customer, basket:Basket, bookings:Booking[], now=Date.now()):Booking {
  const table = findFreeTable(slot,bookings,now)
  if (!table) throw Error('That table is no longer available. Choose a different time.')
  const phone=customer.phone.replace(/[\s()-]/g,'')
  if (customer.name.trim().length<2) throw Error('Enter a name with at least two letters.')
  if (!/^\+?\d{9,15}$/.test(phone)) throw Error('Enter a phone number with 9 to 15 digits.')
  for (const [id,qty] of Object.entries(basket)) {
    if (!menu.some(d=>d.id===id) || !Number.isInteger(qty) || qty<=0 || qty>20)
      throw Error('Choose 1 to 20 portions of a listed dish.')
  }
  const items = orderItems(basket)
  if (items.length && !canPreorder(slot, now)) throw Error('Pre-orders need two hours. Change the time or reserve a table only.')
  const booking:Booking={
    ...slot, reference:'SR-'+(104+bookings.length), status:'requested',
    customer:{name:customer.name.trim(),phone}, table:table.number
  }
  if (items.length) booking.preOrder = {items, total:total(items), startTime:cookingStartTime(slot,items)}
  booking.status='confirmed'
  return booking
}

export function kitchenTicket(booking:Booking) {
  if (booking.status !== 'confirmed' || !booking.preOrder) return undefined
  const food = booking.preOrder.items.map(item=>item.quantity+' × '+item.name).join(', ')
  return 'Start at '+booking.preOrder.startTime+' · '+food
}
export function cancelBooking(bookings:Booking[], reference:string, now=Date.now()):Booking[] {
  return bookings.map(b=>b.reference===reference && b.status==='confirmed' && arrival(b)>now ?
    {...b,status:'cancelled' as const} : b)
}
