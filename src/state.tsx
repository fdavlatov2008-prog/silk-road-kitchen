import AsyncStorage from '@react-native-async-storage/async-storage'
import { Text } from 'react-native'
import { Page, s } from './ui'
import { createContext, useEffect, useContext, useState, ReactNode } from 'react'
import { Basket, Booking, startingSlot } from './model'

const key = 'silk-road-kitchen.bookings.v1'
function useDraft() {
  const [basket, setBasket] = useState<Basket>({})
  const [slot,setSlot] = useState(()=>startingSlot())
  const [bookings,setBookings] = useState<Booking[]>([])
  const [approved,setApproved]=useState(false)
  const [latest,setLatest]=useState<Booking | null>(null)
  const [loading,setLoading]=useState(true)
  const [failed,setFailed]=useState(false)
  useEffect(()=>{
    AsyncStorage.getItem(key).then(raw=>{
      const saved = raw ? JSON.parse(raw) : []
      if (!Array.isArray(saved)) throw Error('Invalid booking data')
      setBookings(saved)
    }).catch(()=>setFailed(true)).finally(()=>setLoading(false))
  },[])
  async function save(next:Booking[]){
    try {
      await AsyncStorage.setItem(key,JSON.stringify(next))
      setBookings(next)
    } catch {
      throw Error('Could not save. Please check your device storage and try again.')
    }
  }
  return {loading, failed, basket, setBasket, slot, setSlot, bookings, save, approved, setApproved, latest,setLatest}
}
const Context = createContext<ReturnType<typeof useDraft> | null>(null)
export function Provider({children}:{children:ReactNode}){
  const state=useDraft()
  if(state.loading) return <Page><Text style={s.note}>Opening your kitchen…</Text></Page>
  if(state.failed) return <Page><Text style={s.warning}>Could not open saved bookings. Check device storage, then reopen the app.</Text></Page>
  return <Context.Provider value={state}>{children}</Context.Provider>
}
export function useKitchen(){
  const state = useContext(Context)
  if (!state) throw Error('Missing Kitchen provider')
  return state
}
