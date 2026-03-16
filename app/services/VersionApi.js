import axios from 'app/model/axios'

export const getIosVersionApi = requestBody => {
  return axios.get('/version/ios', requestBody)
}
