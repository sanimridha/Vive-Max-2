import React, { useState, useEffect, useContext } from 'react'
import { ScrollView, StyleSheet, View, Linking } from 'react-native'
import CoversHeader from 'app/components/CoversHeader'
import ProductDetailCard from 'app/components/ProductDetailCard'
import ProductDetailInfo from 'app/components/ProductDetailInfo'
import ProductDetailRatings from 'app/components/ProductDetailRatings'
import TabView from 'app/components/TabView'
import { Context } from 'app/contexts/Context'
import moment from 'moment'
import CustomNavigationBar from 'app/components/CustomNavigationBar'
import _ from 'lodash'
import Button from 'app/components/Button'
import SafeAreaView from 'react-native-safe-area-view'
import { windowWidth } from 'app/constants/Layout'
import { MixpanelInstance } from '../../../Analytics'
import { isBanned } from 'app/utils/Validation'
import Indicator from 'app/components/Indicator'
import { isAndroid } from 'app/constants/Layout'
import { getProductDetail } from 'app/services/ProductApi'
import BottomGradient from '../../components/BottomGradient'

const source = [
  {
    value: 0,
    name: 'Info',
  },
  {
    value: 1,
    name: 'Ratings',
  },
]

const ProductDetailScreen = props => {
  const { route, navigation } = props
  const { productId } = route.params
  const [selectedIndex, setSelectedIndex] = useState(0)
  const { dispatch } = useContext(Context)
  const [product, setProduct] = useState({})
  const [tab, setTab] = useState(source)
  const [loading, setLoading] = useState(false)

  const mixpanel = MixpanelInstance

  useEffect(() => {
    fetchProductDetail(productId)
  }, [])

  const fetchProductDetail = async productId => {
    setLoading(true)

    try {
      const response = await getProductDetail(
        productId,
        moment().format('YYYY-MM-DD HH:mm:ss'),
      ).catch(err => {
        if (err) {
          navigation.push('ProductNotFound')
        }
      })
      setProduct(_.get(response, 'data', []))

      dispatch({
        type: 'SET_FAVORITED_PRODUCT',
        payload: {
          id: response.data.id,
          active: response.data.is_favourite,
        },
      })

      let newTab = _.clone(source)
      const ratings = _.get(response, 'data.ratings', [])
      const ratingsCount = _.sum(
        _.map(ratings, item => {
          if (item.key != 'aroma') return item.count
        }),
      )
      newTab[1].results = ratingsCount
      setTab(newTab)
      setLoading(false)
    } catch (error) {
      console.log(error)
      if (isBanned(error.response, props, dispatch)) return
      setLoading(false)
      console.log(error)
    }
  }

  const renderTabView = () => {
    return (
      <View style={styles.tabContainer}>
        <TabView
          testID="tab-view"
          source={tab}
          value={selectedIndex}
          onSelect={newValue => setSelectedIndex(newValue)}
        />
      </View>
    )
  }

  const renderInfo = () => {
    const { id } = product

    return <ProductDetailInfo key={String(id)} testID="product-info" product={product} {...props} />
  }

  const renderRatings = () => {
    return (
      <ProductDetailRatings
        testID="product-ratings"
        {...props}
        productId={product.id}
        ratings={product.ratings}
        side_effects={product.side_effects}
      />
    )
  }

  const renderFindStores = () => {
    return (
      <View style={styles.findStores}>
        <Button
          testID="find-store-button"
          style={styles.button}
          displayArrow={false}
          displayCustomIcon="findStore"
          onClick={() => openStoreUrl()}
        >
          FIND STORES
        </Button>
        <Button
          testID="begin-report-button"
          style={styles.button}
          displayArrow={false}
          onClick={() => submitReport()}
        >
          BEGIN REPORT
        </Button>
      </View>
    )
  }

  const renderContent = () => {
    switch (selectedIndex) {
      case 0:
        return renderInfo()
      case 1:
        return renderRatings()
      default:
        return null
    }
  }

  const submitReport = () => {
    dispatch({
      type: 'SET_DATA',
      payload: {
        product_type: {
          ...product.product_type,
          serving_size: undefined,
        },
        brand: { id: product.brand, name: product.brand_name },
        product: product,
        fromScreen: 'detail',
      },
    })
    props.navigation.navigate('ReportStart', { source: 'productDetail' })
  }

  const openStoreUrl = () => {
    const url = product.ex_store_url
    if (isAndroid) {
      mixpanel.track('FindStores', {
        brand: product.brand_name,
        product: product.name,
      })
      Linking.openURL(url).catch(e => console.warn(e))
    } else {
      Linking.canOpenURL(url)
        .then(supported => {
          if (!supported) {
            console.log("Can't handle url: " + url)
          } else {
            mixpanel.track('FindStores', {
              brand: product.brand_name,
              product: product.name,
            })
            Linking.openURL(url).catch(e => console.warn(e))
          }
        })
        .catch(err => console.error('An error occurred', err))
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      {!loading && (
        <>
          <CustomNavigationBar
            testID="navigation-bar"
            id={productId}
            type="product"
            navigation={props.navigation}
          />
          <ScrollView style={styles.container}>
            <CoversHeader covers={product.covers ? product.covers.map(item => item.link) : []} />
            <ProductDetailCard product={product} />
            {renderTabView()}
            {renderContent()}
          </ScrollView>
          {renderFindStores()}
        </>
      )}
      {loading && <Indicator style={{ marginTop: 100 }} />}
    </SafeAreaView>
  )
}

export default ProductDetailScreen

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    // backgroundColor: 'white',
    paddingHorizontal: 24,
  },
  button: {
    width: (windowWidth - 48 - 20) / 2,
    marginVertical: 20,
  },
})
