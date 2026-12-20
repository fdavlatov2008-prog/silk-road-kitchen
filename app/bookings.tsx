import { useState } from 'react'
import { Text, View } from 'react-native'
import { router } from 'expo-router'
import { useKitchen } from '../src/state'
import { cancelBooking, arrival, startingSlot } from '../src/model'
import { Page, Action, s } from '../src/ui'
import Receipt from '../src/Receipt'

export default function Bookings(){
  const {bookings,save,setSlot,setApproved}=useKitchen()
  const [pending, ask]=useState('')
  const [error,report]=useState('')
  const [busy, setBusy]=useState(false)
  async function cancel(){
    if(busy) return
    setBusy(true)
    try {
      await save(cancelBooking(bookings,pending))
      ask('')
      report('')
    } catch { report('Could not cancel. Check storage and try again.') }
    finally {setBusy(false)}
  }
  return <Page title="My bookings">
    {!bookings.length && <Text style={s.note}>No reservations yet. Your confirmed tables and pre-orders will appear here.</Text>}
    {bookings.map(b=><View key={b.reference} style={{gap:10}}>
      <Receipt booking={b}/>
      {b.status==='confirmed' && arrival(b)>Date.now() && (pending===b.reference ? <>
        <Text style={s.warning}>Cancel {b.reference} and release this table?</Text>
        <Action label="Keep booking" disabled={busy} run={()=>ask('')}/>
        <Action outline label="Yes, cancel booking" disabled={busy} run={cancel}/>
        {!!error && <Text style={s.warning}>{error}</Text>}
      </> : <Action label="Cancel booking" outline run={()=>ask(b.reference)}/>)}
    </View>)}
    <Action label="Book a table" run={()=>{setSlot(startingSlot());setApproved(false);router.navigate('/book')}}/>
  </Page>
}
