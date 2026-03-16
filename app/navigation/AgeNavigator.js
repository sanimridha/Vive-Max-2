import React, { useContext } from 'react'
import { Platform } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NoneNavigationOptions } from '../navigation/NavigationOptions'
import AgeScreen from '../screens/onboarding/AgeScreen'
import { Context } from '../contexts/Context'
import StatusBarColorRef from '../utils/StatusBarColorRef'

const Stack = createNativeStackNavigator()

const config = Platform.select({
  web: { headerMode: 'screen' },
  default: {},
})

const AgeNavigator = () => {
  const {
    dispatch,
    util: { backgroundColor },
  } = useContext(Context)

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
    <Stack.Navigator screenOptions={config}>
      <Stack.Screen
        name="AskAge"
        component={AgeScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
    </Stack.Navigator>
  )
}

export default AgeNavigator
