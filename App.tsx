import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HomeScreen from "./src/screens/HomeScreen"
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import FormScreen from './src/screens/FormScreen'
import RegisterScreen from './src/screens/RegisterScreen'



const Stack = createNativeStackNavigator();
const App = () => {
  return (



    
    // /<Stack.Screen  name='' component={RegisterScreen}/>

<NavigationContainer>
  <Stack.Navigator>

    <Stack.Screen  name='home' component={HomeScreen}  options={{ headerShown: false }}/>
    <Stack.Screen name='Form' component={FormScreen} />
   
  </Stack.Navigator>
</NavigationContainer> 
  )
}

export default App

const styles = StyleSheet.create({})