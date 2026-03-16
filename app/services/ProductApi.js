import axios from 'app/model/axios'

export const reportNewProduct = requestBody => {
  return axios.post('/product/client-update-product', requestBody, {
    headers: { 'content-type': 'application/json' },
  })
}

export const productDiscovery = requestBody => {
  return axios.post('/product/discovery', requestBody)
}

export const matchesProductDiscovery = requestBody => {
  const { limit, skip, goal } = requestBody
  let requestBodyData = { ...requestBody, type: requestBody.product_type.type }
  Object.keys(requestBodyData).forEach(key => {
    if (Array.isArray(requestBodyData[key]) && requestBodyData[key].length > 0) {
      if (requestBodyData[key].length > 0) {
        requestBodyData[key] = '[' + requestBodyData[key].map(e => `"${e}"`).join(',') + ']'
      } else requestBodyData[key]
    }
  })

  const config = {
    params: {
      limit,
      skip,
      goal: goal[0],
      type: requestBodyData.type,
      cannabinoid: requestBodyData.cannabinoids_type,
    },
  }
  return axios.get('/product/matches-search', { ...config })
}

export const getProductDetail = (productId, now) => {
  return axios.get(`/product/detail/${productId}?now=${now}`)
}

export const getDosageRatingApi = (productId, goal) => {
  return axios.get(`/product/${productId}/dosage-rating/${goal}`)
}
