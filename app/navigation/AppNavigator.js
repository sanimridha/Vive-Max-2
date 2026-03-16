import React from 'react'
import { createNavigationContainerRef, NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import NoneNavigationOptions from './NavigationOptions'

import AuthLoading from './AuthLoading'
import OnboardingNavigator from './OnboardingNavigator'
import AgeNavigator from './AgeNavigator'
import PermissionNavigator from './PermissionNavigator'
import HomeStack from './MainNavigator'
import WalkThroughScreen from '../screens/onboarding/WalkThroughScreen'
import { useData } from '../contexts/Context'
import StatusBarColorRef from '../utils/StatusBarColorRef'

const Stack = createNativeStackNavigator()
const options = { headerShown: false }
const prefix = 'jointly://'

export const navigationRef = createNavigationContainerRef()
const App = () => {
  const linking = {
    prefixes: [prefix],
  }

  const {
    dispatch,
    util: { backgroundColor },
  } = useData()

  const focusListener = event => ({
    focus: () => {
      const color = StatusBarColorRef(event?.route?.name)
      if (color !== backgroundColor) {
        dispatch({
          type: 'SET_BACKGROUND_COLOR',
          payload: color,
        })
      }
    },
  })

  return (
    <NavigationContainer ref={navigationRef} linking={linking}>
      <Stack.Navigator screenOptions={options}>
        <Stack.Screen name="AuthLoading" component={AuthLoading} />
        <Stack.Screen name="Age" component={AgeNavigator} />
        <Stack.Screen
          name="WalkThrough"
          component={WalkThroughScreen}
          options={NoneNavigationOptions}
          listeners={focusListener}
        />
        <Stack.Screen name="Permission" component={PermissionNavigator} />
        <Stack.Screen name="Onboard" component={OnboardingNavigator} />
        <Stack.Screen name="Main" component={HomeStack} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App
