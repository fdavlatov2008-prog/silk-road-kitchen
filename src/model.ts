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
