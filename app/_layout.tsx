import { Provider } from '../src/state'
import { Tabs } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Feather } from '@expo/vector-icons'
import { ink, muted, paper } from '../src/ui'

const icon = (name: 'home' | 'book-open' | 'calendar') =>
  ({color}: {color:string}) => <Feather name={name} size={22} color={color}/>

export default function Layout() {
  return <Provider>
    <StatusBar style="dark"/>
    <Tabs backBehavior="history" screenOptions={{
      headerShown:false, tabBarActiveTintColor:ink, tabBarInactiveTintColor:muted,
      tabBarLabelStyle:{fontSize:12,fontWeight:'600'}, tabBarHideOnKeyboard:true,
      tabBarStyle:{backgroundColor:paper, borderTopColor:'#DDD9CF',paddingTop:4},
    }}>
      <Tabs.Screen name="index" options={{title:'Home',tabBarIcon:icon('home')}}/>
      <Tabs.Screen name="menu" options={{title:'Menu',tabBarIcon:icon('book-open')}}/>
      <Tabs.Screen name="bookings" options={{title:'My bookings',tabBarIcon:icon('calendar')}}/>
      <Tabs.Screen name="book" options={{href:null,title:'Book a table'}}/>
      <Tabs.Screen name="review" options={{href:null,title:'Pre-order'}}/>
      <Tabs.Screen name="confirmed" options={{href:null,title:'Booking confirmed'}}/>
    </Tabs>
  </Provider>
}
