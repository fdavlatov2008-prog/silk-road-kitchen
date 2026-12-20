import { ReactNode } from 'react'
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { Feather } from '@expo/vector-icons'

export const ink = '#153E37'
export const accent = '#A24824'
export const paper = '#FCF9F2'
export const muted = '#566A62'
export const serif = Platform.select({ ios: 'Georgia', android: 'serif', web: 'Georgia', default: 'serif' })

export function Page({ title, children, onBack }: {
  title?: string, children: ReactNode, onBack?: () => void
}) {
  return <SafeAreaView edges={['top','left','right']} style={{flex:1, backgroundColor:paper}}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.page} showsVerticalScrollIndicator={false}>
      {title && <View style={s.row}>
        {onBack && <Pressable style={s.step} onPress={onBack} accessibilityLabel="Back" accessibilityRole="button">
          <Feather name="arrow-left" size={21} color={ink}/>
        </Pressable>}
        <Text style={[s.heading,{flex:1}]}>{title}</Text>
      </View>}
      {children}
    </ScrollView>
  </SafeAreaView>
}

export function Action({label, run, outline=false, disabled=false}: {
  label: string, run: () => void, outline?: boolean, disabled?:boolean
}) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={run}
    style={({pressed})=>[s.button,outline && {backgroundColor:paper}, {opacity: disabled ? 0.45 : pressed ? 0.78 : 1}]}>
    <Text style={{color:outline?ink:'white', fontWeight:'600', fontSize:18,textAlign:'center'}}>{label}</Text>
    <Feather name="arrow-up-right" size={20} color={outline?ink:'white'}/>
  </Pressable>
}

export function backHome() {
  if (router.canGoBack()) router.back()
  else router.replace('/')
}

export const s=StyleSheet.create({
  page:{maxWidth:560,width:'100%',alignSelf:'center',paddingHorizontal:20,paddingTop:20,paddingBottom:40,gap:16},
  heading:{fontFamily:serif,color:ink,fontSize:32,lineHeight:39,fontWeight:'600'},
  title:{fontFamily:serif,color:ink,fontSize:23,lineHeight:29,fontWeight:'600'},
  eyebrow:{fontWeight:'700',fontSize:12,color:accent,letterSpacing:1.7,textTransform:'uppercase'},
  text:{fontSize:16,lineHeight:23,color:ink},
  note:{fontSize:15,lineHeight:21,color:muted},
  strong:{fontWeight:'700',color:ink,fontSize:17},
  warning:{fontSize:16,lineHeight:22,color:'#982E1C'},
  row:{flexDirection:'row',alignItems:'center',gap:12},
  spread:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8},
  box:{backgroundColor:'#FFFFFF',borderRadius:16,padding:16,gap:12,borderWidth:1,borderColor:'#E5E2D8'},
  line:{height:1,backgroundColor:'#DEDCD1'},
  step:{width:44,height:44,alignItems:'center',justifyContent:'center',borderRadius:22,borderColor:'#D7DCD3',borderWidth:1},
  button:{minHeight:56,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:10,paddingHorizontal:16,paddingVertical:13,backgroundColor:ink,borderWidth:1.4,borderColor:ink,borderRadius:15},
  field:{fontSize:17,color:ink,padding:14,borderRadius:12,minHeight:54,borderWidth:1,borderColor:'#BAC8C1',backgroundColor:'white'},
  cover:{width:'100%',aspectRatio:1.4,borderRadius:20,backgroundColor:'#E0DCD2'},
  option:{minWidth:72,minHeight:48,padding:10,alignItems:'center',justifyContent:'center',borderRadius:12,borderColor:'#CED5C9',borderWidth:1},
  chosen:{backgroundColor:ink,borderColor:ink},
  wrap:{flexDirection:'row',flexWrap:'wrap',gap:8},
})
