import React from 'react'
import { View, StyleSheet, Text, Linking, AppState } from 'react-native'
import { LogoIcon } from '../../assets/Svg'
import Button from '../../components/Button'
import LabelButton from '../../components/LabelButton'
import { windowHeight, isAbovePhoneX } from '../../constants/Layout'
import LottieView from 'lottie-react-native'
import NotificationAnim from '../../assets/lottie/notification.json'
import { RESULTS } from 'react-native-permissions'
import { checkNotification, requestNotification } from '../../utils/Notification'
import { MixpanelInstance } from '../../../Analytics'
import { useFocusEffect } from '@react-navigation/native'

const NotificationScreen = props => {
  const mixpanel = MixpanelInstance

  const enableNotification = isEnable => {
    if (isEnable) {
      requestNotification().then(({ status }) => {
        if (status == RESULTS.GRANTED) {
          mixpanel.track('EnableNotification')
          props.navigation.navigate('WalkThrough')
        } else {
          Linking.openSettings()
        }
      })
    } else {
      mixpanel.track('PermissionsLater', { type: 'Notification' })
      props.navigation.navigate('WalkThrough')
    }
  }

  const handleAppStateChange = nextAppState => {
    if (nextAppState == 'active') {
      checkNotification().then(({ status }) => {
        if (status == RESULTS.GRANTED) {
          mixpanel.track('EnableNotification')
          props.navigation.navigate('WalkThrough')
        }
      })
    }
  }

  useFocusEffect(
    React.useCallback(() => {
      const listener2 = AppState.addEventListener('change', handleAppStateChange)

      return () => {
        listener2.remove()
      }
    }, []),
  )

  const render = () => {
    return (
      <View style={styles.baseView}>
        <View style={styles.logo}>
          <LogoIcon />
        </View>
        <View style={styles.iconView}>
          <LottieView source={NotificationAnim} autoPlay={true} loop={false} />
        </View>
        <Text style={[styles.text, { marginTop: 20 }]}>
          Receive discrete tips to enhance your cannabis wellness experience.
        </Text>
        <Button
          testID="enable-notification-button"
          style={styles.buttonEnable}
          displayArrow={false}
          onClick={() => {
            enableNotification(true)
          }}
        >
          ENABLE NOTIFICATIONS
        </Button>
        <LabelButton
          testID="later-button"
          style={styles.buttonLater}
          onClick={() => {
            enableNotification(false)
          }}
        >
          I&apos;LL DO THIS LATER
        </LabelButton>
      </View>
    )
  }

  return render()
}

const styles = StyleSheet.create({
  baseView: {
    backgroundColor: '#F3F5F9',
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logo: {
    marginTop: windowHeight * 0.09,
  },
  iconView: {
    alignSelf: 'stretch',
    flex: 1,
    marginTop: 20,
  },
  icon: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  text: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 16,
    color: '#5E5F72',
    lineHeight: 22,
    textAlign: 'center',
  },
  buttonEnable: {
    width: '100%',
    marginTop: windowHeight * 0.046,
  },
  buttonLater: {
    marginTop: 10,
    marginBottom: isAbovePhoneX ? windowHeight * 0.048 : windowHeight * 0.018,
  },
})

export default NotificationScreen
