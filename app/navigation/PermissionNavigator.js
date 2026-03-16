import React from 'react'
import { Platform } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NoneNavigationOptions } from '../navigation/NavigationOptions'
import LocationScreen from '../screens/onboarding/LocationScreen'
import NotificationScreen from '../screens/onboarding/NotificationScreen'
import { useData } from '../contexts/Context'
import StatusBarColorRef from '../utils/StatusBarColorRef'

const Stack = createNativeStackNavigator()

const config = Platform.select({
  web: { headerMode: 'screen' },
  default: {},
})

const PermissionNavigator = () => {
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
    <Stack.Navigator screenOptions={config}>
      <Stack.Screen
        name="Location"
        component={LocationScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="Notification"
        component={NotificationScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
    </Stack.Navigator>
  )
}

export default PermissionNavigator
