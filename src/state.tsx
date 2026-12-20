import { createContext, useContext, useState, ReactNode } from 'react'
import { Basket, Booking, startingSlot } from './model'

function useDraft() {
  const [basket, setBasket] = useState<Basket>({})
  const [slot,setSlot] = useState(()=>startingSlot())
  const [bookings,setBookings] = useState<Booking[]>([])
  return {basket, setBasket, slot, setSlot, bookings, setBookings}
}
const Context = createContext<ReturnType<typeof useDraft> | null>(null)
export function Provider({children}:{children:ReactNode}){
  return <Context.Provider value={useDraft()}>{children}</Context.Provider>
}
export function useKitchen(){
  const state = useContext(Context)
  if (!state) throw Error('Missing Kitchen provider')
  return state
}
