import React, { useEffect, useState } from 'react'
import { Alert, Linking, AppState, Text, TextInput, Platform, View } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import DeviceInfo from 'react-native-device-info'
import * as Sentry from '@sentry/react-native'
import OneSignal from 'react-native-onesignal'
import Config from 'react-native-config'
import AppNavigator from './app/navigation/AppNavigator'
import OfflineNotice from './app/components/OfflineNotice'
import { ContextProvider } from './app/contexts/Context'
import { MixpanelInstance } from './Analytics'
import { setFirstOpen, checkFirstOpen } from 'app/utils/Storage'
import axios from 'app/model/axios'
import { setJSExceptionHandler } from 'react-native-exception-handler'
import CustomStatusBar from './app/components/CustomStatusBar'

const mixpanel = MixpanelInstance

Sentry.init({ dsn: Config.SENTRY_DSN })
setJSExceptionHandler((error, isFatal) => {
  Sentry.nativeCrash(error)
  Sentry.captureException(error)
  Sentry.captureMessage('Something went wrong')
  console.log(error)
})

// Initialize OneSignal
OneSignal.setAppId(Config.ONESIGNAL_APP_ID)

const App = () => {
  const [alertVisible, setAlertVisible] = useState(false)

  useEffect(() => {
    globalDisableAutoFontScaling()
    trackFirstOpen()
    // checkAppVersion()
  }, [])

  const trackFirstOpen = async () => {
    const firstOpen = await checkFirstOpen()
    if (!firstOpen) {
      mixpanel.track('$ae_first_open', '')
      mixpanel.track('$ae_first_app_open_date', new Date())
      setFirstOpen(true)
    }
  }

  const globalDisableAutoFontScaling = () => {
    Text.defaultProps = Text.defaultProps || {}
    Text.defaultProps.allowFontScaling = false
    TextInput.defaultProps = TextInput.defaultProps || {}
    TextInput.defaultProps.allowFontScaling = false
  }

  const checkAppVersion = async () => {
    if (Platform.OS === 'ios') {
      try {
        const response = await axios.get(`/version/ios`, {
          params: {
            version_number: DeviceInfo.getVersion(),
            build_number: DeviceInfo.getBuildNumber(),
            source: Config.BUILD_SOURCE,
          },
        })
        const data = response.data
        if (data.force_upgrade) {
          setAlertVisible(true)
          popUpgradePrompt(data.redirect_uri)
        }
      } catch (error) {
        console.log(error)
      }
    }
  }

  const popUpgradePrompt = url => {
    Alert.alert(
      '',
      'To continue, please update to the newest Jointly app.',
      [
        {
          text: 'UPDATE NOW',
          onPress: () => {
            setAlertVisible(false)
            Linking.canOpenURL(url)
              .then(supported => {
                if (!supported) {
                  console.log("Can't handle url: " + url)
                } else {
                  Linking.openURL(url).catch(e => console.log(e))
                }
              })
              .catch(err => console.log('An error occurred', err))
          },
        },
      ],
      { cancelable: false },
    )
  }

  useEffect(() => {
    const listener = AppState.addEventListener('change', handleAppStateChange)

    return function cleanup() {
      listener.remove()
    }
  })

  const handleAppStateChange = async nextAppState => {
    if (nextAppState == 'active' && alertVisible == false) {
      // checkAppVersion()
    }
  }

  return (
    <ContextProvider>
      <View style={{ flex: 1 }}>
        <CustomStatusBar />
        <SafeAreaProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <AppNavigator />
          </GestureHandlerRootView>
        </SafeAreaProvider>
        {/* <OfflineNotice /> */}
      </View>
    </ContextProvider>
  )
}

export default Sentry.wrap(App)
