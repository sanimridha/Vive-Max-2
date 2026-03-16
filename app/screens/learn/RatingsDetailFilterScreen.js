import React, { useContext, useEffect } from 'react'
import Filter from 'app/screens/common/Filter'
import { Context } from 'app/contexts/Context'
import _ from 'lodash'
import { initialFilterState } from 'app/reducers/rootReducer'

const RatingsDetailFilterScreen = props => {
  const { dispatch } = useContext(Context)

  const reset = () => {
    dispatch({
      type: 'SET_RATINGS_DETAIL_FILTER',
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
      type: 'SET_RATINGS_DETAIL_FILTER',
      payload: {
        data: savedData,
      },
    })
    props.navigation.pop()
  }

  return (
    <Filter
      testID="filter"
      {...props}
      fromScreen={'ratingsDetail'}
      onNext={onNext}
      max={3}
      goals={3}
    />
  )
}

export default RatingsDetailFilterScreen
