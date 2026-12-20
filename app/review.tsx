import { useRef, useState } from 'react'
import { Text, TextInput, View } from 'react-native'
import { router } from 'expo-router'
import { useKitchen } from '../src/state'
import { Action, Page, s, backHome } from '../src/ui'
import Stepper from '../src/Stepper'
import { dayLabel, orderItems, subtotal, total, money, confirmBooking, canPreorder, setQuantity, cookingStartTime } from '../src/model'

export default function Review(){
  const {basket, setBasket, slot, bookings, save, approved, setApproved, setLatest}=useKitchen()
  const [name,setName]=useState('')
  const [phone,setPhone]=useState('')
  const [error,setError]=useState('')
  const saving=useRef(false)
  const items=orderItems(basket)
  const early=canPreorder(slot)
  async function confirm(){
    if(saving.current || !approved) return
    saving.current=true
    try {
      const booking=confirmBooking(slot,{name,phone},basket,bookings)
      await save([booking,...bookings])
      setLatest(booking)
      setBasket({})
      setApproved(false)
      setName('')
      setPhone('')
      setError('')
      router.replace('/confirmed')
    } catch(e) {
      setError(e instanceof Error ? e.message : 'Could not save your booking.')
    } finally { saving.current=false }
  }
  if (!approved) return <Page title="Your table" onBack={backHome}>
    <Action label="Choose a time" run={()=>router.navigate('/book')}/>
  </Page>
  return <Page title={items.length?'Pre-order':'Review booking'} onBack={backHome}>
    <Text style={s.strong}>{dayLabel(slot.date)} · {slot.time} · {slot.guests} guests</Text>
    <Action outline label="Change table details" run={()=>router.navigate('/book')}/>
    {items.map(item=><View key={item.id} style={s.box}>
      <View style={s.spread}><Text style={s.strong}>{item.name}</Text>
        <Text style={s.strong}>{money(subtotal(item))}</Text></View>
      <View style={s.spread}>
        <Text style={s.note}>{money(item.priceUZS)}</Text>
        <Stepper label={item.name} value={item.quantity} min={0}
          onChange={n=>setBasket(setQuantity(basket,item.id,n))}/>
      </View>
    </View>)}
    {items.length>0 && <>
      <View style={s.spread}><Text style={s.title}>Total</Text><Text style={s.title}>{money(total(items))}</Text></View>
      {early?<Text style={s.note}>Kitchen starts at {cookingStartTime(slot,items)}.</Text>:
        <Text style={s.warning}>Food needs two hours’ notice. Pick a later time or remove the dishes.</Text>}
    </>}
    {early && <Action outline label="Add dishes" run={()=>router.navigate('/menu')}/>}
    {!early && items.length>0 && <Action outline label="Remove food" run={()=>setBasket({})}/>}
    <Text style={s.eyebrow}>Guest details</Text>
    <Text style={s.note}>Demo only. Use a sample name and phone number.</Text>
    <TextInput accessibilityLabel="Name" placeholder="Name" placeholderTextColor="#6D7975" style={s.field}
      value={name} onChangeText={setName} maxLength={60}/>
    <TextInput accessibilityLabel="Phone" placeholder="Phone" placeholderTextColor="#6D7975" style={s.field}
      keyboardType="phone-pad" value={phone} onChangeText={setPhone} maxLength={22}/>
    {!!error && <Text style={s.warning} accessibilityRole="alert">{error}</Text>}
    <Action label="Confirm booking" disabled={!early && !!items.length} run={confirm}/>
  </Page>
}
