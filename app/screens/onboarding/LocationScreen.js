import React, { useEffect, useRef } from 'react'
import { View, StyleSheet, Text, Linking, AppState, Platform } from 'react-native'
import { LogoIcon } from '../../assets/Svg'
import Button from '../../components/Button'
import LabelButton from '../../components/LabelButton'
import { windowHeight, isAbovePhoneX } from '../../constants/Layout'
import LottieView from 'lottie-react-native'
import LocationAnim from '../../assets/lottie/location.json'
import { RESULTS } from 'react-native-permissions'
import { checkLocation, requestLocation } from 'app/utils/Location'
import { Geolocation } from 'app/utils/Geolocation'
import { checkNotification } from 'app/utils/Notification'
import { setAlreadyRequestLocation, checkAlreadyRequestLocation } from 'app/utils/Storage'
import { MixpanelInstance } from '../../../Analytics'

const LocationScreen = props => {
  const mixpanel = MixpanelInstance
  const refValue = useRef(1)
  const enableLocation = async isEnable => {
    if (isEnable) {
      const result = await requestLocation()
      if (result == RESULTS.GRANTED) {
        Platform.OS === 'ios' && (await Geolocation.requestAuthorization())
        mixpanel.track('EnableLocation')
        await toNext()
      } else {
        const alreadyRequestLocation = await checkAlreadyRequestLocation()
        alreadyRequestLocation ? Linking.openURL('app-settings:') : await toNext()
      }
      setAlreadyRequestLocation(true)
    } else {
      mixpanel.track('PermissionsLater', { type: 'Location' })
      await toNext()
    }
  }

  const toNext = async () => {
    const result = await checkNotification()
    if (result.status == RESULTS.GRANTED) {
      if (refValue.current == 1) {
        refValue.current = 2
        props.navigation.navigate('WalkThrough')
      }
    } else {
      props.navigation.replace('Notification')
    }
  }

  const handleAppStateChange = async nextAppState => {
    if (nextAppState == 'active') {
      await checkPermssion()
    }
  }

  const checkPermssion = async () => {
    try {
      const result = await checkLocation()
      if (result == RESULTS.GRANTED) {
        mixpanel.track('EnableLocation')
        await toNext()
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    const listener = AppState.addEventListener('change', handleAppStateChange)

    return function cleanup() {
      listener.remove()
    }
  })

  const render = () => {
    return (
      <View style={styles.baseView}>
        <View style={styles.logo}>
          <LogoIcon />
        </View>
        <View style={styles.iconView}>
          <LottieView source={LocationAnim} autoPlay={true} loop={false} />
        </View>
        <Text style={[styles.text, { marginTop: 20 }]}>
          So you can view products from your state.
        </Text>
        <Button
          testID="enable-location-button"
          style={styles.buttonEnable}
          displayArrow={false}
          onClick={() => {
            enableLocation(true)
          }}
        >
          ENABLE LOCATION
        </Button>
        <LabelButton
          testID="later-button"
          style={styles.buttonLater}
          onClick={() => {
            enableLocation(false)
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

export default LocationScreen
