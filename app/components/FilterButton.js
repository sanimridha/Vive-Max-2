import React, { useContext, useEffect } from 'react'
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native'
import _ from 'lodash'
import { Context } from 'app/contexts/Context'
import { initialFilterState } from 'app/reducers/rootReducer'
import { FilterIcon } from 'app/assets/Svg'

const FilterButton = props => {
  const { goToSearchFilter, fromScreen, disabled = false } = props
  const {
    util: {
      productFilterOnStore,
      productFilterOnBrand,
      filterOnSearch,
      filterOnProduct,
      filterOnLearn,
      filterOnImpactDetail,
      filterOnRatingsDetail,
      filterOnFavoriteProduct,
      filterOnMonitor,
      locationState,
    },
  } = useContext(Context)

  let filter
  switch (fromScreen) {
    case 'storeDetail':
      filter = productFilterOnStore
      break
    case 'brandDetail':
      filter = productFilterOnBrand
      break
    case 'search':
      filter = filterOnSearch
      break
    case 'product':
      filter = filterOnProduct
      break
    case 'learn':
      filter = filterOnLearn
      break
    case 'impactDetail':
      filter = filterOnImpactDetail
      break
    case 'ratingsDetail':
      filter = filterOnRatingsDetail
      break
    case 'favoriteProduct':
      filter = filterOnFavoriteProduct
      break
    case 'monitor':
      filter = filterOnMonitor
      break
  }

  const hasFilter = !_.isEqual(filter, initialFilterState)

  const calculateBadgeNumber = () => {
    if (fromScreen == 'monitor') {
      return filter.goal.length
    } else {
      var number = 0
      if (filter.goal && filter.goal.length > 0) {
        number += 1
      }
      if (filter.product_type.type && filter.product_type.type.length > 0) {
        number += 1
      }
      if (filter.cannabinoid && filter.cannabinoid.length > 0) {
        number += 1
      }
      if (
        !['learn', 'impactDetail'].includes(fromScreen) &&
        locationState != undefined &&
        locationState != 'ALL'
      ) {
        number += 1
      }

      return number
    }
  }

  return (
    <TouchableOpacity
      style={[styles.filterButton, props.style, { opacity: disabled ? 0.5 : 1 }]}
      onPress={goToSearchFilter}
      disabled={disabled}
    >
      {hasFilter ? (
        <View style={styles.badge}>
          <Text style={styles.number}>{calculateBadgeNumber()}</Text>
        </View>
      ) : (
        <View style={{ marginRight: 5 }}>
          <FilterIcon color={'#5E5F71'} />
        </View>
      )}
      <Text style={styles.filterText}>{props.label || 'Filters'}</Text>
    </TouchableOpacity>
  )
}

export default FilterButton

const styles = StyleSheet.create({
  filterButton: {
    height: 32,
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00000019',
    borderRadius: 5,
    paddingHorizontal: 8,
    marginRight: 8,
    flexDirection: 'row',
  },
  filterText: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 12,
    color: '#5E5F71',
    marginTop: 3,
  },
  badge: {
    backgroundColor: '#832EA1',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    marginRight: 6,
  },
  number: {
    fontFamily: 'MaisonNeue-Medium',
    color: 'white',
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    paddingTop: 1,
  },
})
