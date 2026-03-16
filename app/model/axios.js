import Axios from 'axios'
import { Auth } from 'aws-amplify'
import { createNavigationContainerRef } from '@react-navigation/native'
import { getToken, removeToken, removeUser, removeDefaultFilterShown } from '../utils/Storage'
import Config from 'react-native-config'
import { navigationRef } from '../navigation/AppNavigator'

const axios = Axios.create()
axios.defaults.baseURL = Config.BASE_URL
axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded;charset=UTF-8'
axios.interceptors.request.use(async config => {
  // Do something with request config
  const token = await getToken()
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`
  } else {
    config.headers['Authorization'] =
      'Bearer b3a3d314cda91822fb6ba1900a0d80b140d104eb52dd47a3d7a51e125e2d42bf'
  }

  return config
})
// Add a response interceptor
axios.interceptors.response.use(
  response => {
    // Do something with response data
    return response
  },
  async error => {
    // Do something with response error
    const { status } = error.response
    if (status == '401') {
      await removeUser()
      await removeToken()
      await removeDefaultFilterShown()
      await Auth.signOut()

      // if (navigationRef.isReady()) {
      navigationRef.navigate('AuthLoading')
      // }
    }

    return Promise.reject(error)
  },
)
export default axios
