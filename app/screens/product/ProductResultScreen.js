import React, { useContext, useState, useEffect, useRef } from 'react'
import {
  StyleSheet,
  View,
  FlatList,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native'
import { Context } from 'app/contexts/Context'
import { windowWidth } from 'app/constants/Layout'
import FilterButton from 'app/components/FilterButton'
import _ from 'lodash'
import { initialFilterState } from 'app/reducers/rootReducer'
import Modal from 'react-native-modal'
import { RatingsIcon, CloseModalIcon } from 'app/assets/Svg'
import { setOurRatingsModalShown, checkOurRatingsModalShown } from 'app/utils/Storage'
import { limit } from 'app/constants/Data'
import { isBanned } from 'app/utils/Validation'
import { MixpanelInstance } from '../../../Analytics'
import { matchesProductDiscovery } from '../../services/ProductApi'
import { useIsFocused } from '@react-navigation/native'
import MatchesProductListCell from '../../components/cell/MatchesProductListCell'

const mixpanel = MixpanelInstance

const ProductResultScreen = props => {
  const Focused = useIsFocused()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const {
    util: { filterOnProduct, locationState },
    dispatch,
  } = useContext(Context)
  const listView = useRef('listView')
  const [totalSelectedProducts, setTotalSelectedProducts] = useState(0)

  useEffect(() => {
    showModal()
  }, [])

  useEffect(() => {
    if (Focused == true) {
      fetchProducts()
    }
  }, [filterOnProduct, Focused])

  const showModal = async () => {
    const isOurRatingsModalShown = await checkOurRatingsModalShown()
    setModalVisible(!isOurRatingsModalShown)
  }

  const fetchProducts = async infinite => {
    try {
      setLoading(true)
      let filterData = {}
      if (!_.isEqual(filterOnProduct, initialFilterState)) {
        filterData = {
          ...filterOnProduct,
          cannabinoids_type: filterOnProduct.cannabinoid.includes('dontknow')
            ? undefined
            : filterOnProduct.cannabinoid,
          cannabinoid: undefined,
          location_state: !!locationState && locationState !== 'ALL' ? locationState : undefined,
        }
      }
      const requestData = {
        ...filterData,
        sort: 'best',
        skip: infinite ? data.length : 0,
        limit: limit,
      }
      const response = await matchesProductDiscovery(requestData)
      if (infinite) {
        setData([...data, ..._.get(response, 'data.selectedProducts', [])])
      } else {
        setData(_.get(response, 'data.selectedProducts', []))
      }

      if (response?.data?.totalSelectedProducts)
        setTotalSelectedProducts(response.data.totalSelectedProducts)

      !infinite && listView.current.scrollToOffset({ x: 0, y: 0, animated: false })
      setLoading(false)
    } catch (error) {
      console.log(error)
      setData([])
      setTotalSelectedProducts(0)
      setLoading(false)
      if (isBanned(error.response, props, dispatch)) return
    }
  }

  const goToSearchFilter = () => {
    props.navigation.navigate('ProductSearchFilter')
  }

  const renderSortBar = () => {
    return (
      <View style={styles.sortRow}>
        <FilterButton fromScreen="product" goToSearchFilter={goToSearchFilter} label={'Filters'} />
        {!!totalSelectedProducts && (
          <Text style={styles.resultTitle}>
            {totalSelectedProducts} Product{totalSelectedProducts > 1 ? 's' : ''}
          </Text>
        )}
      </View>
    )
  }

  const renderIndicator = () => {
    return (
      <View
        style={{
          position: 'absolute',
          top: 60,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color="#000000" />
      </View>
    )
  }

  const renderNoResults = () => {
    return (
      <View
        style={{
          position: 'absolute',
          top: 60,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={styles.noResultTitle}>No products found 😞</Text>
        <Text style={styles.noResultLabel}>
          {/* eslint-disable-next-line max-len */}
          It seems there are no products in your area that match your criteria. You can modify your
          search by selecting the Filters button.
        </Text>
      </View>
    )
  }

  const onEndReached = () => {
    if (!loading && totalSelectedProducts != data.length) {
      fetchProducts(true)
    }
  }

  const productListCellOnPress = item => {
    mixpanel.track('ProductDiscovery_Products', {
      brand: item.brand_name,
      product: item.name,
    })
    props.navigation.push('ProductDetail', { productId: item.id })
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderSortBar()}
      <FlatList
        ref={listView}
        style={styles.list}
        onEndReached={onEndReached}
        data={data}
        keyExtractor={(_, index) => 'key' + index}
        renderItem={({ item, index }) => (
          <MatchesProductListCell
            key={index}
            {...item}
            filter={filterOnProduct}
            onPress={() => productListCellOnPress(item)}
          />
        )}
      />
      {!loading && data.length == 0 && renderNoResults()}
      {loading && renderIndicator()}
      <Modal isVisible={modalVisible} backdropOpacity={0.5}>
        <View style={[styles.modal, { width: windowWidth - 50 }]}>
          <RatingsIcon />
          <Text style={styles.modalTitle}>Our Ratings</Text>
          <Text style={styles.modalSubTitle}>
            {/* eslint-disable-next-line max-len */}
            Jointly ratings are 100% generated by unbiased, authentic user experiences and are
            closely monitored and protected from manipulation.
          </Text>
          <TouchableOpacity
            style={styles.close}
            onPress={() => {
              setOurRatingsModalShown(), setModalVisible(false)
            }}
          >
            <CloseModalIcon />
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  title: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    color: '#5E5F71',
    opacity: 0.7,
  },
  row: {
    paddingVertical: 20,
    flexDirection: 'row',
    paddingHorizontal: 18,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  cell: {
    width: '43%',
  },
  labelRow: {
    marginTop: 10,
    flexDirection: 'row',
  },
  label: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#5E5F71',
    marginRight: 10,
  },
  productTitle: {
    fontSize: 11,
    color: '#5E5F71',
    fontStyle: 'italic',
  },
  list: {
    marginTop: 10,
  },
  sortRow: {
    width: windowWidth,
    paddingHorizontal: 20,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  resultTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 14,
    color: '#12162D',
    marginLeft: 10,
  },
  noResultTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    color: '#12162D',
    textAlign: 'center',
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
  modal: {
    height: 400,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
    paddingTop: 80,
  },
  modalTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    lineHeight: 28,
    color: '#12162D',
    marginTop: 30,
  },
  modalSubTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 13,
    lineHeight: 20,
    color: '#5E5F72',
    marginTop: 10,
    paddingHorizontal: 16,
    textAlign: 'center',
  },
  close: {
    position: 'absolute',
    width: 28,
    height: 28,
    top: 10,
    right: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
})

export default ProductResultScreen
