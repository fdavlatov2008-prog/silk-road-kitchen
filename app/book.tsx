import { ScrollView, Pressable, Text, View } from 'react-native'
import { router } from 'expo-router'
import { Action, Page, backHome, s } from '../src/ui'
import Stepper from '../src/Stepper'
import { useKitchen } from '../src/state'
import { times, days, dayLabel, canPreorder, findFreeTable, suggestSlot, Slot, portions } from '../src/model'

function Choice({ value, selected, onChoose }:{value:string,selected:boolean,onChoose:()=>void}){
  return <Pressable accessibilityRole="button" accessibilityState={{selected}}
    onPress={onChoose} style={[s.option,selected && s.chosen]}>
    <Text style={[s.text,selected && {color:'white',fontWeight:'700'}]}>{value}</Text>
  </Pressable>
}

export default function Book(){
  const {slot, setSlot, bookings, basket, approved, setApproved}=useKitchen()
  const checked=approved
  const setChecked=setApproved
  const available=checked && findFreeTable(slot,bookings)
  const early = canPreorder(slot)
  const count = portions(basket)
  const next = checked && (!available || !early) ? suggestSlot(slot, bookings, Date.now(), !!count || !early) : undefined
  function change(patch:Partial<Slot>){
    setSlot({...slot,...patch})
    setChecked(false)
  }
  return <Page title="Book a table" onBack={backHome}>
    <Text style={s.note}>Tashkent time · Two-hour seating · Up to 8 guests</Text>
    <Text style={s.eyebrow}>Date · {dayLabel(slot.date)}</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={{gap:8,paddingBottom:6}}>
      {days().map(d=><Choice key={d} value={dayLabel(d)} selected={d===slot.date} onChoose={()=>change({date:d})}/>)}
    </ScrollView>
    <View style={s.spread}><Text style={s.strong}>Guests</Text>
      <Stepper label="guests" value={slot.guests} max={8} onChange={guests=>change({guests})}/></View>
    <Text style={s.eyebrow}>Arrival time</Text>
    <View style={s.wrap}>{times.map(t=>
      <Choice key={t} value={t} selected={t===slot.time} onChoose={()=>change({time:t})}/>)}</View>
    {!checked && <Action label="Check availability" run={()=>setChecked(true)}/>}
    {checked && <View style={s.box}>
      <Text accessibilityLiveRegion="polite" style={available?s.strong:s.warning}>
        {available ? 'Table '+available.number+' available at '+slot.time : 'No table available at this time.'}
      </Text>
      {available && !early && <Text style={s.note}>Food needs two hours’ notice. You can still reserve just the table.</Text>}
      {next && <Action outline label={'Try '+dayLabel(next.date)+' · '+next.time} run={()=>change(next)}/>}
      {available && early && <Action label="Choose dishes" run={()=>router.navigate('/menu')}/>}
      {available && <Action outline label={count?'View pre-order':'Table only'} run={()=>router.navigate('/review')}/>}
    </View>}
  </Page>
}
