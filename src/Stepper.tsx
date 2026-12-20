import { Pressable, Text, View } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { ink, s } from './ui'

type Props = { label:string, value:number, onChange:(n:number)=>void, min?:number, max?:number }
export default function Stepper({label,value,onChange,min=1,max=20}:Props){
  return <View style={s.row}>
    <Pressable accessibilityLabel={'Decrease '+label} accessibilityRole="button"
      disabled={value<=min} onPress={()=>onChange(value-1)} style={[s.step,{opacity:value<=min ? 0.4 : 1}]}>
      <Feather name={value===1 && min===0 ? 'trash-2':'minus'} size={18} color={ink}/>
    </Pressable>
    <Text style={s.strong}>{value}</Text>
    <Pressable accessibilityLabel={'Increase '+label} accessibilityRole="button"
      disabled={value>=max} onPress={()=>onChange(value+1)} style={[s.step,{opacity:value>=max ? 0.4 : 1}]}>
      <Feather name="plus" size={18} color={ink}/>
    </Pressable>
  </View>
}
