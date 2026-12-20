import { router } from 'expo-router'
import { Image, View, Text, useWindowDimensions } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { Page, Action, s, ink, accent } from '../src/ui'

export default function Home() {
  const {height,width}=useWindowDimensions()
  return <Page>
    <View style={s.spread}>
      <View style={s.row}>
        <Feather name="sun" size={25} color={accent}/>
        <Text style={s.eyebrow}>Tashkent, Uzbekistan</Text>
      </View>
      <Feather name="map-pin" size={20} color={ink}/>
    </View>
    <Text style={[s.heading,{fontSize:width<365?32:39,lineHeight:46}]}>Silk Road Kitchen</Text>
    <Image accessibilityLabel="Sunlit tables in the dining courtyard" source={require('../assets/courtyard.jpg')}
      style={[s.cover,{height:Math.min(300,Math.max(158,height*0.335)),borderTopLeftRadius:90,borderTopRightRadius:90}]}/>
    <View style={s.row}><Feather name="clock" color={accent} size={19}/>
      <Text style={s.text}>Open daily   11:00 – 23:00</Text>
    </View>
    <Text style={s.note}>Reserve your table and choose your dishes at least two hours ahead. We’ll have them ready when you arrive.</Text>
    <Action label="Book a table" run={()=>router.navigate('/book')}/>
    <Action label="View menu" outline run={()=>router.navigate('/menu')}/>
  </Page>
}
