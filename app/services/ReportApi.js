import axios from 'app/model/axios'

export const getReportLatestProductApi = () => {
  return axios.get('/report/latest/products')
}

export const submitReportApi = requestBody => {
  return axios.post('/report/', requestBody)
}

export const editReportApi = (requestBody, reportId) => {
  return axios.put(`/report/${reportId}`, requestBody)
}

export const getReportMonitor = requestBody => {
  return axios.get('/report/monitor', requestBody)
}

export const getReportList = () => {
  return axios.get('/report/list')
}

export const getUnratedProductApi = () => {
  return axios.get('/report/get-unrated-products')
}
export const getHomeData = requestBody => {
  return axios.get('/report/get-home-details', requestBody)
}
