export const getFilterKeys = fromScreen => {
  let filter, actionType
  switch (fromScreen) {
    case 'storeDetail':
      filter = 'productFilterOnStore'
      actionType = 'SET_STORE_FILTER'
      break
    case 'brandDetail':
      filter = 'productFilterOnBrand'
      actionType = 'SET_BRAND_FILTER'
      break
    case 'search':
      filter = 'filterOnSearch'
      actionType = 'SET_FILTER'
      break
    case 'product':
      filter = 'filterOnProduct'
      actionType = 'SET_PRODUCT_FILTER'
      break
    case 'learn':
      filter = 'filterOnLearn'
      actionType = 'SET_LEARN_FILTER'
      break
    case 'impactDetail':
      filter = 'filterOnImpactDetail'
      actionType = 'SET_IMPACT_DETAIL_FILTER'
      break
    case 'ratingsDetail':
      filter = 'filterOnRatingsDetail'
      actionType = 'SET_RATINGS_DETAIL_FILTER'
      break
    case 'favoriteProduct':
      filter = 'filterOnFavoriteProduct'
      actionType = 'SET_FAVORITE_PRODUCT_FILTER'
      break
    case 'monitor':
      filter = 'filterOnMonitor'
      actionType = 'SET_MONITOR_FILTER'
      break
  }

  return {
    filterKey: filter,
    actionType,
  }
}
