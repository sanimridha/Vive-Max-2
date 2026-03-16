import React, { useContext, useEffect } from 'react'
import { Context } from 'app/contexts/Context'
import _ from 'lodash'
import Filter from 'app/screens/common/Filter'
import { initialFilterState } from 'app/reducers/rootReducer'

const ProductSearchFilterScreen = props => {
  const { navigation } = props
  const { dispatch } = useContext(Context)

  const reset = () => {
    dispatch({
      type: 'SET_PRODUCT_FILTER',
      payload: {
        data: initialFilterState,
      },
    })
    navigation.pop()
  }

  useEffect(() => {
    navigation.setParams({ reset: reset })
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
      type: 'SET_PRODUCT_FILTER',
      payload: {
        data: savedData,
      },
    })
    navigation.pop()
  }

  return <Filter {...props} fromScreen={'product'} onNext={onNext} max={1} maxP={3} goals={1} />
}

export default ProductSearchFilterScreen
