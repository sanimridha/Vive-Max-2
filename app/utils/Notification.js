import { requestNotifications, checkNotifications } from 'react-native-permissions'

export const checkNotification = async () => {
  return await checkNotifications()
}

export const requestNotification = async () => {
  return await requestNotifications(['alert', 'sound'])
}
