import IOSGeolocation from '@react-native-community/geolocation'
import AndroidGeolocation from 'react-native-geolocation-service'
import { isAndroid } from '../constants/Layout'

export const Geolocation = isAndroid ? AndroidGeolocation : IOSGeolocation

export const LocationOption = isAndroid
  ? {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 10000,
    }
  : {}
