import React from 'react'
import { Platform } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import {
  ForgotPasswordNavigationOptions,
  TermsNavigationOptions,
  PrivacyNavigationOptions,
} from '../navigation/NavigationOptions'
import OnboardingScreen from 'app/screens/onboarding/OnboardingScreen'
import SignUpScreen from 'app/screens/onboarding/SignUpScreen'
import SignInScreen from 'app/screens/onboarding/SignInScreen'
import ForgotPasswordScreen from 'app/screens/onboarding/ForgotPasswordScreen'
import PrivacyScreen from 'app/screens/onboarding/PrivacyScreen'
import TermsScreen from 'app/screens/onboarding/TermsScreen'
import { useData } from '../contexts/Context'
import StatusBarColorRef from '../utils/StatusBarColorRef'

const Stack = createNativeStackNavigator()

const config = Platform.select({
  web: { headerMode: 'screen' },
  default: {},
})

const OnboardingStack = () => {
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
      <Stack.Screen name="Onboarding" component={OnboardingScreen} listeners={focusListener} />
      <Stack.Screen name="Signup" component={SignUpScreen} listeners={focusListener} />
      <Stack.Screen name="Signin" component={SignInScreen} listeners={focusListener} />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={ForgotPasswordNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="Privacy"
        component={PrivacyScreen}
        options={PrivacyNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="Terms"
        component={TermsScreen}
        options={TermsNavigationOptions}
        listeners={focusListener}
      />
    </Stack.Navigator>
  )
}

export default OnboardingStack
