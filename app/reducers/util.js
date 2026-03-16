const utilReducer = (state, action) => {
  switch (action.type) {
    case 'SET_BACKGROUND_COLOR':
      return {
        ...state,
        backgroundColor: action.payload,
      }
    case 'SET_CURRENT_LOCATION':
      return {
        ...state,
        currentLocation: action.payload.coordinates,
        locationState: action.payload.location_state,
      }
    case 'SET_FAVORITED_PRODUCTS':
      return {
        ...state,
        favoritedProducts: action.payload.products,
      }
    case 'SET_FAVORITED_PRODUCT':
      return {
        ...state,
        favoritedProducts: {
          ...state.favoritedProducts,
          [action.payload.id]: action.payload.active,
        },
      }
    case 'SET_FAVORITED_STORES':
      return {
        ...state,
        favoritedStores: action.payload.stores,
      }
    case 'SET_FAVORITED_STORE':
      return {
        ...state,
        favoritedStores: {
          ...state.favoritedStores,
          [action.payload.id]: action.payload.active,
        },
      }
    case 'SET_FAVORITED_BRANDS':
      return {
        ...state,
        favoritedBrands: action.payload.brands,
      }
    case 'SET_FAVORITED_BRAND':
      return {
        ...state,
        favoritedBrands: {
          ...state.favoritedBrands,
          [action.payload.id]: action.payload.active,
        },
      }
    case 'SET_BRAND_FILTER':
      return {
        ...state,
        productFilterOnBrand: action.payload.data,
      }
    case 'SET_STORE_FILTER':
      return {
        ...state,
        productFilterOnStore: action.payload.data,
      }
    case 'SET_FILTER':
      return {
        ...state,
        filterOnSearch: action.payload.data,
      }
    case 'SET_PRODUCT_FILTER':
      return {
        ...state,
        filterOnProduct: action.payload.data,
      }
    case 'SET_LEARN_FILTER':
      return {
        ...state,
        filterOnLearn: action.payload.data,
      }
    case 'SET_IMPACT_DETAIL_FILTER':
      return {
        ...state,
        filterOnImpactDetail: action.payload.data,
      }
    case 'SET_RATINGS_DETAIL_FILTER':
      return {
        ...state,
        filterOnRatingsDetail: action.payload.data,
      }
    case 'SET_FAVORITE_PRODUCT_FILTER':
      return {
        ...state,
        filterOnFavoriteProduct: action.payload.data,
      }
    case 'SET_MONITOR_FILTER':
      return {
        ...state,
        filterOnMonitor: action.payload.data,
      }
    case 'SET_GOING_SCENE':
      return {
        ...state,
        goingScene: action.payload.data,
        goingSceneWithParams: action.payload.params,
      }
    default:
      return state
  }
}

export default utilReducer
