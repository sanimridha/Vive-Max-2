import React, { useEffect, useContext, useState } from 'react'
import {
  StyleSheet,
  View,
  Modal,
  Text,
  Linking,
  AppState,
  Platform,
  TouchableOpacity,
} from 'react-native'
import { windowWidth } from 'app/constants/Layout'
import LocationAnim from 'app/assets/lottie/location.json'
import LottieView from 'lottie-react-native'
import Button from 'app/components/Button'
import LabelButton from 'app/components/LabelButton'
import { RESULTS, openSettings } from 'react-native-permissions'
import { checkLocation, requestLocation } from 'app/utils/Location'
import { Geolocation, LocationOption } from 'app/utils/Geolocation'
import { Context } from 'app/contexts/Context'
import Indicator from 'app/components/Indicator'
import { MixpanelInstance } from '../../Analytics'
import { userLocationApi } from '../services/UserApi'
import { CloseModalIcon, CloseModalIconGray } from '../assets/Svg'
import { useNavigation } from '@react-navigation/native'

const mixpanel = MixpanelInstance

const EnableLocationModal = props => {
  const navigation = useNavigation()
  const { dispatch } = useContext(Context)
  const { notNow, toNext } = props
  const [loading, setLoading] = useState(false)
  const [modalVisible, setmodalVisible] = useState(true)

  const enableLocation = async isEnable => {
    if (isEnable) {
      const result = await requestLocation()
      if (result == RESULTS.GRANTED) {
        mixpanel.track('EnableLocation')
        await uploadCurrentLocation()
      } else {
        if (Platform.OS === 'ios') {
          Linking.openURL('app-settings:')
        }
        if (Platform.OS === 'android') {
          openSettings()
        }
      }
    } else {
      mixpanel.track('PermissionsLater', { type: 'Location' })
      notNow()
    }
  }

  const handleAppStateChange = async nextAppState => {
    if (nextAppState == 'active') {
      await checkPermission()
    }
  }

  const checkPermission = async () => {
    try {
      const result = await checkLocation()
      if (result == RESULTS.GRANTED) {
        mixpanel.track('EnableLocation')
        await uploadCurrentLocation()
      }
    } catch (error) {
      console.log(error)
    }
  }

  const uploadCurrentLocation = async () => {
    await Geolocation.getCurrentPosition(
      info => {
        if (info && info.coords) {
          setLoading(true)
          userLocationApi({ coordinates: [info.coords.longitude, info.coords.latitude] })
            .then(response => {
              dispatch({
                type: 'SET_CURRENT_LOCATION',
                payload: {
                  coordinates: info.coords,
                  location_state: response?.data?.location_state
                    ? response.data.location_state
                    : 'ALL',
                },
              })
              toNext()
              setLoading(false)
            })
            .catch(error => {
              setLoading(false)
              console.log(error)
            })
        }
      },
      error => {
        console.log(error)
      },
      LocationOption,
    )
  }
  const goToLocationList = () => {
    navigation.navigate('LocationList', { fromScreen: 'search' })
  }

  useEffect(() => {
    const listener = AppState.addEventListener('change', handleAppStateChange)

    return function cleanup() {
      listener.remove()
    }
  })

  return (
    <Modal visible={modalVisible} animationType="fade" transparent={true}>
      <View style={styles.modalContainer}>
        <View style={styles.bg}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => {
              navigation.navigate('Home')
            }}
          >
            <CloseModalIconGray />
          </TouchableOpacity>
          <View style={styles.iconView}>
            <LottieView source={LocationAnim} autoPlay={true} loop={false} />
          </View>
          <Text style={styles.title}>View Products in Your State</Text>
          <Text style={styles.subTitle}>
            Select your state or enable location sharing to see which products are available in your
            state.
          </Text>
          <LabelButton
            style={styles.buttonLater}
            onClick={() => {
              // enableLocation(false)
              goToLocationList()
              setmodalVisible(false)
            }}
            displayBorder={true}
          >
            SELECT STATE
          </LabelButton>
          <Button
            style={styles.buttonEnable}
            displayArrow={false}
            onClick={() => {
              enableLocation(true)
              setmodalVisible(false)
            }}
          >
            ENABLE
          </Button>
        </View>
      </View>
      {loading && <Indicator />}
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0000007F',
    borderRadius: 10,
  },
  bg: {
    paddingHorizontal: 12,
    borderRadius: 10,
    width: windowWidth * 0.88,
    backgroundColor: 'white',
    alignContent: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    lineHeight: 24,
    color: '#12162D',
    textAlign: 'center',
    fontStyle: 'normal',
  },
  iconView: {
    width: (windowWidth - 50) / 3,
    height: (windowWidth - 50) / 3,
    marginTop: 20,
    alignSelf: 'center',
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    color: '#5E5F72',
    textAlign: 'center',
    paddingHorizontal: 6,
    marginTop: 16,
  },
  buttonEnable: {
    marginBottom: 20,
    marginTop: 10,
  },
  buttonLater: {
    marginTop: 32,
  },
  closeButton: { position: 'absolute', left: 15, top: 15 },
})

export default EnableLocationModal
