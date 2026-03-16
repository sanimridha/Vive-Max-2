import { request, check, PERMISSIONS } from 'react-native-permissions'
import { Platform } from 'react-native'

export const checkLocation = async () => {
  if (Platform.OS === 'ios') {
    return await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE)
  }
  if (Platform.OS === 'android') {
    return await check(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION)
  }
}

export const requestLocation = async () => {
  if (Platform.OS === 'ios') {
    return await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE)
  }
  if (Platform.OS === 'android') {
    return await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION)
  }
}
