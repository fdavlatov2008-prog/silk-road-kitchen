import { Text,View } from 'react-native'
import { router } from 'expo-router'
import { Feather } from '@expo/vector-icons'
import { useKitchen } from '../src/state'
import Receipt from '../src/Receipt'
import { Action, Page, ink, s } from '../src/ui'

export default function Confirmed(){
  const {latest,bookings}=useKitchen()
  const current=bookings.find(b=>b.reference===latest?.reference)
  return <Page>
    {current?.status==='confirmed' && <>
      <View style={{alignItems:'center',gap:15,paddingTop:20}}>
        <Feather name="check-circle" color={ink} size={62}/>
        <Text style={s.heading}>Booking confirmed</Text>
      </View>
      <Receipt booking={current}/>
    </>}
    <Action label="My bookings" run={()=>router.replace('/bookings')}/>
    <Action label="Home" outline run={()=>router.replace('/')}/>
  </Page>
}
