import axios from 'app/model/axios'

export const postFavouriteBrand = requestBody => {
  return axios.post('/favourite/brand', requestBody)
}

export const brandDetailApi = (brandId, requestBody) => {
  return axios.post(`/brand/detail/${brandId}`, requestBody)
}

export const searchBrandNames = text => {
  return axios.get(`/brand/admin-search?search_key=${text}&limit=10&skip=0`)
}
