import axios from 'app/model/axios'

export const userSignupApi = requestBody => {
  return axios.post('/user/sign-up', requestBody)
}

export const userSigninApi = requestBody => {
  return axios.post('/user/sign-in', requestBody)
}

export const userForgotPassword = email => {
  return axios.get(`/user/forgot-password?email=${encodeURIComponent(email)}`)
}

export const userSocialProvider = requestBody => {
  return axios.post('/user/sign-in/social-provider', requestBody)
}

export const getUserProfileApi = () => {
  return axios.get('/user/profile')
}
export const editUserAvatarUpdateApi = requestBody => {
  return axios.put('/user/avatar', requestBody)
}

export const userLocationApi = requestBody => {
  return axios.post('/user/location', requestBody)
}

export const completeUserProfileApi = requestBody => {
  return axios.post('/user/profile/complete', requestBody)
}

export const getAuthHashApi = distinctId => {
  return axios.get(`user/generate-auth-hash?distinctId=${distinctId}`)
}
