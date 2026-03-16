import combineReducers from './combineReducers'
import reportReducer from './report'
import productReducer from './product'
import searchReducer from './search'
import utilReducer from './util'
import profileReducer from './profileReducer'
import editprofileReducer from './editProfileReducer'

export const initialFilterState = {
  goal: [],
  product_type: {
    type: [],
    specific: [],
  },
  cannabinoid: [],
}

export const initialState = {
  report: {},
  product: {},
  search: {},
  util: {
    currentLocation: null,
    favoritedProducts: {},
    favoritedBrands: {},
    favoritedStores: {},
    productFilterOnBrand: initialFilterState,
    productFilterOnStore: initialFilterState,
    filterOnSearch: initialFilterState,
    filterOnProduct: initialFilterState,
    filterOnLearn: initialFilterState,
    filterOnImpactDetail: initialFilterState,
    filterOnRatingsDetail: initialFilterState,
    filterOnFavoriteProduct: initialFilterState,
    filterOnMonitor: initialFilterState,
    goingScene: null,
    backgroundColor: '#F3F5F9',
  },
  user: {
    profile: {
      weight: 99,
      height: {
        feet: 0,
        inches: 0,
      },
    },
  },
}

const appReducer = combineReducers({
  report: reportReducer,
  product: productReducer,
  search: searchReducer,
  util: utilReducer,
  user: profileReducer,
  editProfile: editprofileReducer,
})

const rootReducer = (state, action) => {
  switch (action.type) {
    case 'LOGOUT':
      state = initialState
  }

  return appReducer(state, action)
}

export default rootReducer
