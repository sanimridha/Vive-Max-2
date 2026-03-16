import axios from 'app/model/axios'

export const learningCenterImpact = requestBody => {
  return axios.post('/learning_center/impact', requestBody)
}

export const learningCenterRating = requestBody => {
  return axios.post('/learning_center/ratings', requestBody)
}

export const learningCenterImpactDetail = requestBody => {
  return axios.post('/learning_center/impact/detail', requestBody)
}
