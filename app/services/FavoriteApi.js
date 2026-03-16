import axios from 'app/model/axios'

export const deleteFavourite = requestBody => {
  return axios.delete('/favourite', requestBody)
}

export const postFavourite = requestBody => {
  return axios.post('/favourite', requestBody)
}

export const getFavoriteProducts = requestBody => {
  return axios.post('/favourite/product', requestBody)
}
