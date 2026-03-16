import React, { useState, useEffect, useContext, useRef } from 'react'
import { StyleSheet, View, Text, FlatList } from 'react-native'
import CoversHeader from 'app/components/CoversHeader'
import ProductListCell from 'app/components/cell/ProductListCell'
import { windowWidth } from 'app/constants/Layout'
import { Context } from 'app/contexts/Context'
import CustomNavigationBar from 'app/components/CustomNavigationBar'
import _ from 'lodash'
import FilterButton from 'app/components/FilterButton'
import { initialFilterState } from 'app/reducers/rootReducer'
import SafeAreaView from 'react-native-safe-area-view'
import moment from 'moment'
import EnableLocationModal from 'app/components/EnableLocationModal'
import { checkLocation } from 'app/utils/Location'
import { RESULTS } from 'react-native-permissions'
import { isBanned } from 'app/utils/Validation'
import Indicator from 'app/components/Indicator'
import { limit } from 'app/constants/Data'
import { brandDetailApi } from 'app/services/BrandApi'
import { useIsFocused } from '@react-navigation/native'

const BrandDetailScreen = props => {
  const { route } = props
  const { brandId } = route.params

  const { dispatch, util, user } = useContext(Context)
  const [brand, setBrand] = useState({})
  const [enableLocationModalVisible, setEnableLocationModalVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [productCount, setProductCount] = useState(0)
  const [products, setProducts] = useState([])
  const listView = useRef('listView')

  const { navigation } = props
  const Focused = useIsFocused()
  const { productFilterOnBrand, locationState } = util

  useEffect(() => {
    checkPermssion()
  }, [])

  useEffect(() => {
    const unsubcribe = navigation.addListener('focus', () => {
      checkPermssion()
    })

    return unsubcribe
  }, [navigation])

  useEffect(() => {
    fetchBrandDetail()
  }, [productFilterOnBrand])

  const checkPermssion = async () => {
    try {
      const result = await checkLocation()
      setEnableLocationModalVisible(result != RESULTS.GRANTED)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchBrandDetail = async infinite => {
    let filterData = {}
    if (!_.isEqual(productFilterOnBrand, initialFilterState)) {
      filterData = {
        ...productFilterOnBrand,
        cannabinoids_type: productFilterOnBrand.cannabinoid,
        cannabinoid: undefined,
      }
    }

    try {
      setLoading(true)

      const response = await brandDetailApi(brandId, {
        include_product: true,
        include_store: true,
        now: moment().format('YYYY-MM-DD HH:mm:ss'),
        location_state: locationState,
        ...filterData,
        skip: infinite ? products.length : 0,
        limit: limit,
      })
      setBrand(_.get(response, 'data', []))
      if (infinite) {
        setProducts([...products, ..._.get(response, 'data.products', [])])
      } else {
        setProducts(_.get(response, 'data.products', []))
      }
      setProductCount(_.get(response, 'data.count.product', 0))

      dispatch({
        type: 'SET_FAVORITED_BRAND',
        payload: {
          id: response.data.id,
          active: response.data.is_favourite,
        },
      })
      !infinite && listView.current.scrollToOffset({ x: 0, y: 0, animated: false })
      setLoading(false)
    } catch (error) {
      if (isBanned(error.response, props, dispatch)) return
      setLoading(false)
      console.log(error)
    }
  }

  const notNow = () => {
    setEnableLocationModalVisible(false)
    props.navigation.pop()
  }

  const toNext = () => {
    setEnableLocationModalVisible(false)
    fetchBrandDetail()
  }

  const renderBrandInfo = () => {
    return (
      <View style={styles.brandInfoContainer}>
        <Text style={styles.brandName}>{brand.name}</Text>
        <Text style={styles.brandInfo}>{brand.introduction}</Text>
      </View>
    )
  }

  const renderHeader = () => {
    return (
      <View>
        <CoversHeader covers={brand.covers ? brand.covers.map(item => item.link) : []} />
        {renderBrandInfo()}
        {renderSortBar()}
      </View>
    )
  }

  const goToSearchFilter = () => {
    props.navigation.navigate('Filter', { fromScreen: 'brandDetail' })
  }

  const renderSortBar = () => {
    return (
      <View style={styles.sortRow}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <FilterButton
            testID="filter-button"
            fromScreen="brandDetail"
            goToSearchFilter={goToSearchFilter}
          />
        </View>
      </View>
    )
  }

  const renderCell = (item, index) => {
    return (
      <ProductListCell
        key={index}
        testID={`product-cell-${index}`}
        displayFavorite={!!user.id}
        filter={productFilterOnBrand}
        onPress={() => props.navigation.push('ProductDetail', { productId: item.id })}
        goal={[]}
        {...item}
        brand_name={brand.name}
      />
    )
  }

  const onEndReached = () => {
    if (!loading && productCount != products.length) {
      fetchBrandDetail(true)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <CustomNavigationBar
        testID="navigation-bar"
        id={brandId}
        type="brand"
        navigation={props.navigation}
      />
      <FlatList
        testID="brand-list"
        ref={listView}
        ListHeaderComponent={renderHeader}
        style={{ flex: 1 }}
        onEndReached={onEndReached}
        contentInset={{ bottom: 16 }}
        data={products}
        keyExtractor={(_, index) => 'key' + index}
        renderItem={({ item, index }) => renderCell(item, index)}
      />
      {Focused == true && locationState === undefined && (
        <EnableLocationModal toNext={() => toNext()} notNow={() => notNow()} />
      )}
      {loading && <Indicator testID="loading-indicator" style={{ marginTop: 100 }} />}
    </SafeAreaView>
  )
}

export default BrandDetailScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  tabContainer: {
    paddingTop: 16,
  },
  findStores: {
    height: 86,
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  brandInfoContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  brandName: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    color: '#12162D',
  },
  brandInfo: {
    color: '#5E5F72',
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    marginTop: 12,
    lineHeight: 18,
  },
  sortRow: {
    width: windowWidth,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
})
