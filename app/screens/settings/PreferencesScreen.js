import React, { useEffect, useState, useContext } from 'react'
import {
  StyleSheet,
  SafeAreaView,
  View,
  SectionList,
  Text,
  Switch,
  AppState,
  Linking,
  Platform,
  ActivityIndicator,
} from 'react-native'
import { RESULTS } from 'react-native-permissions'
import { checkLocation, requestLocation } from 'app/utils/Location'
import { MixpanelInstance } from '../../../Analytics'
import { Geolocation, LocationOption } from 'app/utils/Geolocation'
import { Context } from 'app/contexts/Context'
import { checkNotification, requestNotification } from 'app/utils/Notification'
import { userLocationApi } from '../../services/UserApi'

const mixpanel = MixpanelInstance

const PreferencesScreen = props => {
  const { dispatch } = useContext(Context)
  const [enableLocation, setEnableLocation] = useState(false)
  const [enablePushNotification, setEnablePushNotification] = useState(false)
  const [loading, setloading] = useState(true)

  useEffect(() => {
    checkPermission()
  }, [])

  useEffect(() => {
    const listener = AppState.addEventListener('change', handleAppStateChange)

    return () => {
      listener.remove()
    }
  }, [])

  const checkPermission = async () => {
    await checkLocationPermssion()
    await checkNotificationPermission()
    setloading(false)
  }

  const onValueChange = (value, index) => {
    switch (index) {
      case 'Location':
        enableLocationTriggered(value)
        break
      case 'Push notifications':
        enableNotificationTriggered(value)
        break
    }
  }

  const openSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:')
    }
    if (Platform.OS === 'android') {
      Linking.openSettings()
    }
  }

  const enableLocationTriggered = async isEnable => {
    if (isEnable) {
      const result = await requestLocation()
      if (result == RESULTS.GRANTED) {
        mixpanel.track('EnableLocation')
        setEnableLocation(true)
        await uploadCurrentLocation()
      } else {
        openSettings()
      }
    } else {
      openSettings()
    }
  }

  const enableNotificationTriggered = async isEnable => {
    if (isEnable) {
      const result = await requestNotification()
      if (result.status == RESULTS.GRANTED) {
        setEnablePushNotification(true)
        mixpanel.track('EnableNotification')
      } else {
        openSettings()
      }
    } else {
      openSettings()
    }
  }

  const handleAppStateChange = async nextAppState => {
    if (nextAppState == 'active') {
      await checkLocationPermssion()
      await checkNotificationPermission()
    }
  }

  const checkNotificationPermission = async () => {
    try {
      const result = await checkNotification()
      if (result.status == RESULTS.GRANTED) {
        setEnablePushNotification(true)
        mixpanel.track('EnableNotification')
      } else {
        setEnablePushNotification(false)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const checkLocationPermssion = async () => {
    try {
      const result = await checkLocation()

      if (result == RESULTS.GRANTED) {
        setEnableLocation(true)
        mixpanel.track('EnableLocation')
        await uploadCurrentLocation()
      } else {
        setEnableLocation(false)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const uploadCurrentLocation = async () => {
    await Geolocation.getCurrentPosition(
      info => {
        if (info && info.coords) {
          userLocationApi({ coordinates: [info.coords.longitude, info.coords.latitude] })
            .then(response => {
              dispatch({
                type: 'SET_CURRENT_LOCATION',
                payload: {
                  coordinates: info.coords,
                  location_state: response.data.location_state,
                },
              })
            })
            .catch(error => {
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

  const renderOptions = () => {
    return (
      <View style={styles.list}>
        <View style={{ height: 50 }}>
          <Text style={styles.section}>Location</Text>
        </View>
        <View style={styles.cell}>
          <Text style={styles.title}>Enable Location</Text>
          <Text style={styles.subTitle}>
            Enable location to view products available in your area.
          </Text>
          <Switch
            style={styles.switch}
            onValueChange={value => onValueChange(value, 'Location')}
            value={enableLocation}
            trackColor={{ true: '#832EA1', false: null }}
          />
        </View>

        <View style={{ height: 50 }}>
          <Text style={styles.section}>Push Notifications</Text>
        </View>
        <View style={styles.cell}>
          <Text style={styles.title}>Enable Push Notifications</Text>
          <Text style={styles.subTitle}>
            To receive discreet and personalized tips to enhance your cannabis experience.
          </Text>
          <Switch
            style={styles.switch}
            onValueChange={value => onValueChange(value, 'Push notifications')}
            value={enablePushNotification}
            trackColor={{ true: '#832EA1', false: null }}
          />
        </View>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      {loading == true ? (
        <ActivityIndicator size={'large'} color={'#000000'} style={{ flex: 1 }} />
      ) : (
        renderOptions()
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F5F9',
    flex: 1,
  },
  list: {
    marginHorizontal: 16,
  },
  section: {
    fontSize: 16,
    fontFamily: 'Quicksand-Bold',
    color: '#12162D',
    paddingTop: 16,
  },
  cell: {
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  title: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#12162D',
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 13,
    lineHeight: 20,
    color: '#5E5F71',
    marginTop: 18,
  },
  switch: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
})

export default PreferencesScreen
