import { Provider } from '../src/state'
import { Tabs, router } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Feather } from '@expo/vector-icons'
import { Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ink, muted, paper } from '../src/ui'

const tabs = [
  { name: 'index', label: 'Home', path: '/', icon: 'home' },
  { name: 'menu', label: 'Menu', path: '/menu', icon: 'book-open' },
  { name: 'bookings', label: 'My bookings', path: '/bookings', icon: 'calendar' },
] as const

function Navigation({ current }: {current: string}) {
  const {bottom} = useSafeAreaInsets()
  return <View style={{flexDirection:'row', backgroundColor:paper, paddingTop:8,
    paddingBottom:Math.max(10,bottom), borderTopWidth:1, borderTopColor:'#DDD9CF'}}>
    {tabs.map(tab=>{
      const active = current===tab.name
      const color = active ? ink : muted
      return <Pressable key={tab.name} accessibilityRole="tab" accessibilityState={{selected:active}}
        onPress={()=>router.navigate(tab.path)}
        style={{flex:1,minHeight:54,alignItems:'center',justifyContent:'center',gap:4}}>
        <View style={{backgroundColor:active?'#E4EADB':'transparent',paddingHorizontal:15,paddingVertical:3,borderRadius:20}}>
          <Feather name={tab.icon} size={22} color={color}/>
        </View>
        <Text style={{fontSize:13,lineHeight:18,fontWeight:'600',color}}>{tab.label}</Text>
      </Pressable>
    })}
  </View>
}

export default function Layout() {
  return <Provider>
    <StatusBar style="dark"/>
    <Tabs backBehavior="history" screenOptions={{headerShown:false}}
      tabBar={({state})=><Navigation current={state.routes[state.index].name}/>}>
      <Tabs.Screen name="index" options={{title:'Home'}}/>
      <Tabs.Screen name="menu" options={{title:'Menu'}}/>
      <Tabs.Screen name="bookings" options={{title:'My bookings'}}/>
      <Tabs.Screen name="book" options={{href:null,title:'Book a table'}}/>
      <Tabs.Screen name="review" options={{href:null,title:'Pre-order'}}/>
      <Tabs.Screen name="confirmed" options={{href:null,title:'Booking confirmed'}}/>
    </Tabs>
  </Provider>
}
