import { View,Text } from 'react-native'
import { Booking, arrival, dayLabel, kitchenTicket, money, subtotal } from './model'
import { s } from './ui'

export default function Receipt({booking:b}:{booking:Booking}) {
  const state = b.status==='cancelled' ? 'Cancelled' : arrival(b)<=Date.now() ? 'Past' : 'Confirmed'
  return <View style={s.box}>
    <View style={s.spread}><Text style={s.title}>{b.reference}</Text>
      <Text style={s.eyebrow}>{state}</Text></View>
    <Text style={s.strong}>{dayLabel(b.date)} · {b.time}</Text>
    <Text style={s.text}>Table {b.table} · {b.guests} guests</Text>
    {b.preOrder && <>
      <View style={s.line}/>
      {b.preOrder.items.map(it=><View key={it.id} style={s.spread}>
        <Text style={s.text}>{it.quantity} × {it.name}</Text>
        <Text style={s.text}>{money(subtotal(it))}</Text>
      </View>)}
      <View style={s.line}/>
      <View style={s.spread}><Text style={s.strong}>Total</Text>
        <Text style={s.strong}>{money(b.preOrder.total)}</Text></View>
      {state==='Confirmed' && <Text style={s.note}>Kitchen · {kitchenTicket(b)}</Text>}
    </>}
  </View>
}
