import React, { useContext, useEffect } from 'react'
import Filter from 'app/screens/common/Filter'
import { Context } from 'app/contexts/Context'
import _ from 'lodash'
import { initialFilterState } from 'app/reducers/rootReducer'

const FilterScreen = props => {
  const { route } = props
  const { fromScreen } = route.params
  const { dispatch } = useContext(Context)

  let actionType
  switch (fromScreen) {
    case 'storeDetail':
      actionType = 'SET_STORE_FILTER'
      break
    case 'brandDetail':
      actionType = 'SET_BRAND_FILTER'
      break
  }

  const reset = () => {
    dispatch({
      type: actionType,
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
      type: actionType,
      payload: {
        data: savedData,
      },
    })
    props.navigation.pop()
  }

  return <Filter testID="filter" {...props} fromScreen={fromScreen} onNext={onNext} />
}

export default FilterScreen
