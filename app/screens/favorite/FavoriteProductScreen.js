import React, { useEffect, useState, useContext } from 'react'
import { View, StyleSheet, FlatList, Text, SafeAreaView } from 'react-native'
import ProductListCell from 'app/components/cell/ProductListCell'
import { Context } from 'app/contexts/Context'
import FilterButton from 'app/components/FilterButton'
import { windowWidth } from 'app/constants/Layout'
import _ from 'lodash'
import { initialFilterState } from 'app/reducers/rootReducer'
import { isBanned } from 'app/utils/Validation'
import { getFavoriteProducts } from 'app/services/FavoriteApi'

const FavoriteProductScreen = props => {
  const [products, setProducts] = useState([])
  const [total, setTotal] = useState(0)
  const {
    util: { filterOnFavoriteProduct },
    user,
    dispatch,
  } = useContext(Context)
  const { navigation } = props

  useEffect(() => {
    resetFilter()
    if (!user.id) {
      props.navigation.navigate('Onboard', { fromScreen: 'favorites' })
      dispatch({
        type: 'SET_GOING_SCENE',
        payload: {
          data: 'FavoriteProduct',
        },
      })
    }
  }, [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchFavoriteProducts()
    })

    return unsubscribe
  }, [navigation])

  const resetFilter = () => {
    dispatch({
      type: 'SET_FAVORITE_PRODUCT_FILTER',
      payload: {
        data: initialFilterState,
      },
    })
  }

  const fetchFavoriteProducts = async () => {
    try {
      let filterData = {}
      if (!_.isEqual(filterOnFavoriteProduct, initialFilterState)) {
        filterData = {
          ...filterOnFavoriteProduct,
          cannabinoids_type: filterOnFavoriteProduct.cannabinoid,
          cannabinoid: undefined,
        }
      }

      const params = {
        product_filter: filterData,
      }

      const response = await getFavoriteProducts(params)
      const product = response.data.product

      dispatch({
        type: 'SET_FAVORITED_PRODUCTS',
        payload: {
          products: _.keyBy(
            _.filter(product, item => item.product.is_favourite),
            'product.id',
          ),
        },
      })

      setTotal(product.length)
      setProducts(product.map(item => item.product))
    } catch (error) {
      if (isBanned(error.response, props, dispatch)) return
      console.log(error)
    }
  }

  const renderSortBar = () => {
    return (
      <View style={styles.sortRow}>
        <FilterButton
          testID="filter-button"
          fromScreen="favoriteProduct"
          goToSearchFilter={goToSearchFilter}
          label={'Filters'}
        />
        <Text style={styles.resultTitle}>
          {total} {total > 1 ? 'Results' : 'Result'}
        </Text>
      </View>
    )
  }

  const goToSearchFilter = () => {
    navigation.navigate('FavoriteProductFilter')
  }

  const renderNoResultsView = () => {
    return (
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={styles.noResultLabel} testID="no-favorite-products">
          {
            // eslint-disable-next-line max-len
            'Looks like you don’t have any favorite products yet.\n\nTap the little heart on any product screen to add it to your list.'
          }
        </Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderSortBar()}
      {products.length > 0 ? (
        <FlatList
          testID="favorite-product-list"
          style={{ flex: 1, marginTop: 60 }}
          data={products}
          keyExtractor={(_, index) => 'key' + index}
          renderItem={({ item, index }) => (
            <ProductListCell
              testID="product-list-cell"
              key={index}
              displayFavorite={!!user.id}
              filter={filterOnFavoriteProduct}
              onPress={() => props.navigation.push('ProductDetail', { productId: item.id })}
              {...item}
            />
          )}
        />
      ) : (
        renderNoResultsView()
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F5F9',
    flex: 1,
  },
  resultTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 14,
    color: '#12162D',
    marginLeft: 6,
  },
  sortRow: {
    position: 'absolute',
    width: windowWidth,
    paddingHorizontal: 20,
    top: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  noResultLabel: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
    paddingHorizontal: 38,
  },
})

export default FavoriteProductScreen
