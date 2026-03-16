import 'react-native-gesture-handler/jestSetup'
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock'
import mockRNCNetInfo from '@react-native-community/netinfo/jest/netinfo-mock.js'
import mockRNPermission from 'react-native-permissions/mock'
import {
  toHaveTextContent,
  toBeDisabled,
  toBeEnabled,
  toContainElement,
  toHaveProp,
  toHaveStyle,
} from '@testing-library/jest-native'
import { getUserData as mockUserData } from '../__test__/__mocks__/mockData'

expect.extend({
  toHaveTextContent,
  toBeDisabled,
  toBeEnabled,
  toContainElement,
  toHaveProp,
  toHaveStyle,
})

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock')

  Reanimated.default.call = () => {}

  return Reanimated
})

jest.mock('react-native-device-info', () => {
  return {
    getModel: jest.fn(),
    hasNotch: jest.fn(),
  }
})

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage)
jest.mock('@react-native-community/netinfo', () => mockRNCNetInfo)
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper')
jest.mock('react-native/Libraries/EventEmitter/NativeEventEmitter')
jest.mock('react-native-permissions', () => mockRNPermission)

jest.mock('mixpanel-react-native', () => ({
  __esModule: true,
  default: () => jest.fn(),
  Mixpanel: jest.fn(() => ({
    init: jest.fn(),
    initialize: jest.fn(),
    setLoggingEnabled: jest.fn(),
    track: jest.fn(),
    identify: jest.fn(),
    getPeople: jest.fn(() => ({
      set: jest.fn(),
    })),
  })),
}))

jest.mock('@react-native-community/geolocation', () => ({
  __esModule: true,
  default: {
    RNCGeolocation: jest.fn(),
  },
}))

jest.mock('react-native-image-crop-picker', () => ({
  __esModule: true,
  default: {
    openPicker: jest.fn(),
  },
}))

jest.mock('../app/utils/Storage', () => ({
  getUser: jest.fn(() => Promise.resolve(mockUserData)),
  saveUser: jest.fn(),
  setInCompleteYourProfileFlow: jest.fn(),
  checkInCompleteYourProfileFlow: jest.fn(),
  setTimeStampOfLastGetProfile: jest.fn(() => Promise.resolve(new Date())),
  getTimeStampOfLastGetProfile: jest.fn(() => Promise.resolve(new Date())),
  getToken: jest.fn(() => 'some token'),
  removeToken: jest.fn(),
  removeUser: jest.fn(),
  removeDefaultFilterShown: jest.fn(),
}))
