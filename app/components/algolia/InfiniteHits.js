import React, { useContext } from 'react'
import { StyleSheet, View, FlatList, Text } from 'react-native'
import { connectInfiniteHits } from 'react-instantsearch-native'
import AutoSuggestCell from 'app/components/cell/AutoSuggestCell'
import { Context } from 'app/contexts/Context'
import { NavigationContext } from '@react-navigation/native'
import ProductListCell from 'app/components/cell/ProductListCell'
import BrandListCell from 'app/components/cell/BrandListCell'
import { initialFilterState } from 'app/reducers/rootReducer'
import RecentlySubmitCell from 'app/components/cell/RecentlySubmitCell'
import ProductNotFoundLink from 'app/components/ProductNotFoundLink'
import { MixpanelInstance } from '../../../Analytics'

const InfiniteHits = props => {
  const { hits, hasMore, refineNext, type, screen } = props
  const {
    util: { filterOnSearch },
    user,
    dispatch,
  } = useContext(Context)
  const navigation = useContext(NavigationContext)
  const mixpanel = MixpanelInstance

  const resetFilter = () => {
    dispatch({
      type: 'SET_BRAND_FILTER',
      payload: {
        data: initialFilterState,
      },
    })
  }

  const productListCellOnPress = item => {
    mixpanel.track('Search_ProductDetail', {
      brand: item.brand_name,
      product: item.name,
    })
    navigation.push('ProductDetail', { productId: item.objectID })
  }

  const brandListCellOnPress = item => {
    resetFilter()
    mixpanel.track('Search_BrandDetail', { brand: item.name })
    navigation.push('BrandDetail', { brandId: item.objectID })
  }

  const renderItem = (item, index) => {
    switch (type) {
      case 'autoSuggestProduct':
        return <AutoSuggestCell {...item} type="product" />
      case 'autoSuggestBrand':
        return <AutoSuggestCell {...item} type="brand" />
      case 'product':
        return (
          <ProductListCell
            displayFavorite={!!user.id}
            key={index}
            filter={filterOnSearch}
            onPress={() => productListCellOnPress(item)}
            {...item}
          />
        )
      case 'brand':
        return <BrandListCell key={index} onPress={() => brandListCellOnPress(item)} {...item} />
      case 'autoSuggestSubmitReportProduct':
        return <RecentlySubmitCell {...item} />
    }
  }

  const renderFooter = () => {
    return (
      <View style={styles.footer}>
        <ProductNotFoundLink screen={screen} />
      </View>
    )
  }

  const isAutoSuggestCell = () => {
    return (
      type == 'autoSuggestProduct' ||
      type == 'autoSuggestBrand' ||
      type == 'autoSuggestSubmitReportProduct'
    )
  }

  const filteredData = hits.filter(h => {
    const { brand, brand_name: brandName, objectID } = h
    if (!brand) {
      if (brandName === `${user.username}'s personal collection`) {
        return true
      } else {
        if (
          user.pendingProductList &&
          user.pendingProductList.length &&
          user.pendingProductList.includes(objectID)
        ) {
          return true
        } else {
          return false
        }
      }
    } else {
      return true
    }
  })

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={filteredData}
        keyboardShouldPersistTaps="always"
        keyExtractor={item => item.objectID}
        onEndReached={() => hasMore && refineNext()}
        renderItem={({ item, index }) => renderItem(item, index)}
      />
      {isAutoSuggestCell() && renderFooter()}
    </View>
  )
}

const styles = StyleSheet.create({
  item: {
    padding: 10,
    flexDirection: 'column',
  },
  titleText: {
    fontWeight: 'bold',
  },
  footer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  addProduct: {
    color: '#832EA1',
    fontSize: 12,
    fontFamily: 'MaisonNeue-Medium',
    textDecorationLine: 'underline',
    marginVertical: 22,
    lineHeight: 20,
  },
})

export default connectInfiniteHits(InfiniteHits)
