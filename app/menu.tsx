import { useState } from 'react'
import { Text, View, Pressable, Image } from 'react-native'
import { router } from 'expo-router'
import { Feather } from '@expo/vector-icons'
import { Page, s, Action, accent, ink } from '../src/ui'
import { menu, categories, money, setQuantity, portions, MenuItem } from '../src/model'
import { photos } from '../src/images'
import { useKitchen } from '../src/state'
import Stepper from '../src/Stepper'

export default function Menu(){
  const {basket, setBasket, approved}=useKitchen()
  const review=()=>router.navigate(approved?'/review':'/book')
  const [dish, select]=useState<MenuItem | null>(null)
  const [qty, change]=useState(1)
  const count = portions(basket)
  if (dish) {
    const room = 20 - (basket[dish.id] || 0)
    return <Page key={dish.id} title="Dish details" onBack={()=>select(null)}>
      <Image source={photos[dish.id]} style={s.cover} accessibilityLabel={dish.name}/>
      <Text style={s.eyebrow}>{dish.category}   /   {dish.prepMinutes} min</Text>
      <View style={s.spread}><Text style={s.title}>{dish.name}</Text><Text style={s.strong}>{money(dish.priceUZS)}</Text></View>
      <Text style={s.text}>{dish.description}</Text>
      {room>0 && <View style={s.spread}><Text style={s.strong}>Quantity</Text>
        <Stepper label={dish.name} value={qty} max={room} onChange={change}/></View>}
      <Action label={room===0 ? '20 portions selected' : 'Add to pre-order'} disabled={!room}
        run={()=>{setBasket(setQuantity(basket,dish.id,(basket[dish.id]||0)+qty)); select(null)}}/>
    </Page>
  }
  return <Page key="menu" title="Menu">
    {count>0 && <Action label={'View pre-order · '+count} run={review}/>}
    {categories.map(category=><View key={category} style={{gap:12}}>
      <Text style={s.eyebrow}>{category}</Text>
      {menu.filter(item=>item.category===category).map(item=>
        <Pressable accessibilityRole="button" key={item.id} onPress={()=>{change(1);select(item)}} style={[s.row,s.box,{padding:10}]}>
          <Image source={photos[item.id]} style={{width:86,height:86,borderRadius:13}}/>
          <View style={{flex:1,gap:4}}>
            <Text style={s.strong}>{item.name}</Text>
            <Text style={s.note}>{item.prepMinutes} min{basket[item.id]?' · '+basket[item.id]+' selected':''}</Text>
            <Text style={[s.strong,{color:accent,fontSize:15}]}>{money(item.priceUZS)}</Text>
          </View>
          <Feather name="chevron-right" size={19} color={ink}/>
        </Pressable>)}
    </View>)}
    <Action label={count?'View pre-order':'Book a table'} run={review}/>
  </Page>
}
