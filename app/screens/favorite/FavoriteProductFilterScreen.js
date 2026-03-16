import React, { useContext, useEffect } from 'react'
import Filter from 'app/screens/common/Filter'
import { Context } from 'app/contexts/Context'
import _ from 'lodash'
import { initialFilterState } from 'app/reducers/rootReducer'

const FavoriteProductFilterScreen = props => {
  const { dispatch } = useContext(Context)

  const reset = () => {
    dispatch({
      type: 'SET_FAVORITE_PRODUCT_FILTER',
      payload: {
        data: initialFilterState,
      },
    })
    props.navigation.pop()
  }

  useEffect(() => {
    props.navigation.setParams({ reset: reset })
  }, [])

  const onNext = data => {
    const savedData = {
      goal: _.keys(data.goal),
      product_type: {
        type: _.keys(data.product_type.type),
        specific: data.product_type.specific,
      },
      cannabinoid: _.keys(data.cannabinoid),
      location_state: data.location_state,
    }
    dispatch({
      type: 'SET_FAVORITE_PRODUCT_FILTER',
      payload: {
        data: savedData,
      },
    })
    props.navigation.pop()
  }

  return (
    <Filter testID="product-filter" {...props} fromScreen={'favoriteProduct'} onNext={onNext} />
  )
}

export default FavoriteProductFilterScreen
