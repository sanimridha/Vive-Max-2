import { Dimensions, Platform, StatusBar } from 'react-native'
import DeviceInfo from 'react-native-device-info'

export const windowWidth = Dimensions.get('window').width
export const windowHeight = Dimensions.get('window').height
export const isSmallDevice = windowWidth < 375
export const screenPaddingBottom = 20

export const isAbovePhoneX =
  Platform.OS === 'ios' &&
  ((Dimensions.get('window').width === 375 && Dimensions.get('window').height === 812) ||
    (Dimensions.get('window').width === 414 && Dimensions.get('window').height === 896))

export const isBigStressText = text => text === 'Relieve Everday Stress' && isAbovePhoneX

export const isAndroid = Platform.OS === 'android'

export const StatusBarHeight = Platform.select({
  ios: DeviceInfo.hasNotch() ? 44 : 20,
  android: StatusBar.currentHeight,
  default: 0,
})
