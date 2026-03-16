import React, { useState, useEffect, useContext } from 'react'
import { StyleSheet, View, Text, FlatList, TouchableOpacity, Linking, Platform } from 'react-native'
import CoversHeader from 'app/components/CoversHeader'
import TabView from 'app/components/TabView'
import ProductListCell from 'app/components/cell/ProductListCell'
import { windowWidth } from 'app/constants/Layout'
import { LocationIcon, CallIcon, WebsiteIcon, Arrow } from 'app/assets/Svg'
import Line from 'app/components/Line'
import { Context } from 'app/contexts/Context'
import axios from 'app/model/axios'
import CustomNavigationBar from 'app/components/CustomNavigationBar'
import MapView from 'app/components/MapView'
import FilterButton from 'app/components/FilterButton'
import { initialFilterState } from 'app/reducers/rootReducer'
import _ from 'lodash'
import SafeAreaView from 'react-native-safe-area-view'
import moment from 'moment'
import { checkLocation } from 'app/utils/Location'
import { RESULTS } from 'react-native-permissions'
import { Geolocation, LocationOption } from 'app/utils/Geolocation'

const source = [
  {
    value: 0,
    name: 'Products',
  },
  {
    value: 1,
    name: 'Details',
  },
]

const StoreDetailScreen = props => {
  const { route } = props
  const { storeId } = route.params

  const [selectedIndex, setSelectedIndex] = useState(0)
  const { dispatch, util, user } = useContext(Context)
  const { productFilterOnStore } = util

  const [product, setProduct] = useState([])
  const [store, setStore] = useState({})
  const [tab, setTab] = useState(source)

  useEffect(() => {
    fetchStoreDetail(storeId)
  }, [productFilterOnStore])

  const fetchStoreDetail = async storeId => {
    let filterData = {}
    if (!_.isEqual(productFilterOnStore, initialFilterState)) {
      filterData = _.omit(productFilterOnStore, 'cannabinoid') // TODO: if server side accept cannabindoid, we should remove omit
    }

    try {
      const response = await axios.post(`/store/detail/${storeId}`, {
        include_product: true,
        now: moment().format('YYYY-MM-DD HH:mm:ss'),
        ...filterData,
      })
      setStore(_.get(response, 'data', []))

      let newTab = _.clone(source)
      newTab[0].results = _.get(response, 'data.products', []).length
      setTab(newTab)

      dispatch({
        type: 'SET_FAVORITED_STORE',
        payload: {
          id: response.data.id,
          active: response.data.is_favourite,
        },
      })

      setProduct(selectedIndex == 0 ? response.data.products : [])
    } catch (error) {
      console.log(error)
    }
  }

  const onSelect = index => {
    setSelectedIndex(index)
    setProduct(index == 0 ? store.products : [])
  }

  const renderTabView = () => {
    return (
      <View style={styles.tabContainer}>
        <TabView source={tab} value={selectedIndex} onSelect={onSelect} />
      </View>
    )
  }

  const openWebsite = () => {
    Linking.canOpenURL(store.visit_website).then(supported => {
      if (supported) {
        Linking.openURL(store.visit_website)
      } else {
        console.log("Don't know how to open URI: " + store.visit_website)
      }
    })
  }

  const makeCall = () => {
    Linking.openURL(`tel:${store.phone}`).catch(err => console.log(err))
  }

  const getDirections = async (lon, lat) => {
    const locationResult = await checkLocation()
    if (locationResult == RESULTS.GRANTED) {
      await Geolocation.getCurrentPosition(
        info => {
          if (info && info.coords) {
            if (Platform.OS === 'ios') {
              let url = `http://maps.apple.com/?saddr=${info.coords.latitude},${info.coords.longitude}&daddr=${lat},${lon}&dirflg=d`
              console.log(url)
              Linking.canOpenURL(url)
                .then(supported => {
                  if (!supported) {
                    console.log("Can't handle url: " + url)
                  } else {
                    Linking.openURL(url).catch(e => console.warn(e))
                  }
                })
                .catch(err => console.error('An error occurred', err))
            }
          }
        },
        error => {
          console.log(error)
        },
        LocationOption,
      )
    }
  }

  const showLocationInMap = (lon, lat, name) => {
    if (Platform.OS === 'ios') {
      let url = `http://maps.apple.com/?&ll=${lat},${lon}&q=${name}`
      Linking.canOpenURL(url)
        .then(supported => {
          if (!supported) {
            console.log("Can't handle url: " + url)
          } else {
            Linking.openURL(url).catch(e => console.warn(e))
          }
        })
        .catch(err => console.error('An error occurred', err))
    }
  }

  const businessHours = () => {
    const hour = store.business_hours && store.business_hours.filter(item => item.is_today == true)
    if (hour && hour.length > 0) {
      return '  •  ' + hour[0].open_from + ' AM - ' + hour[0].open_to + ' PM'
    }

    return ''
  }

  const renderStoreInfo = () => {
    return (
      <View style={styles.storeInfoContainer}>
        <Text style={styles.storeName}>{store.name}</Text>
        <Text style={[styles.storeInfo, { marginVertical: 10 }]}>
          <Text
            style={{
              fontFamily: 'MaisonNeue-Bold',
              color: store.is_open_now == true ? '#8BD852' : '#E23636',
            }}
          >
            {store.is_open_now == true ? 'Open Now' : 'Closed'}
          </Text>
          {businessHours()}
        </Text>
        <Line />
        <TouchableOpacity
          testID="get-direction-action"
          style={styles.storeDetailCell}
          onPress={() =>
            getDirections(store.location.coordinates[0], store.location.coordinates[1])
          }
        >
          <LocationIcon />
          <Text style={[styles.storeInfo, { marginLeft: 12 }]}>Get Directions</Text>
        </TouchableOpacity>
        <Line />
        <TouchableOpacity style={styles.storeDetailCell} onPress={makeCall}>
          <CallIcon />
          {store.phone && (
            <Text style={[styles.storeInfo, { marginLeft: 12 }]}>Call ({store.phone})</Text>
          )}
        </TouchableOpacity>
        <Line />
        <TouchableOpacity style={styles.storeDetailCell} onPress={openWebsite}>
          <WebsiteIcon />
          <Text style={[styles.storeInfo, { marginLeft: 12 }]}>Visit Website</Text>
        </TouchableOpacity>
      </View>
    )
  }

  const renderHeader = () => {
    return (
      <View>
        <CoversHeader covers={store.covers ? store.covers.map(item => item.link) : []} />
        {renderStoreInfo()}
        {renderTabView()}
        {renderSortBar()}
      </View>
    )
  }

  const renderFooter = () => {
    if (selectedIndex == 0) {
      return <View />
    }

    return (
      <View style={styles.storeDetail}>
        <Text style={styles.storeName}>About</Text>
        <Text style={[styles.storeInfo, { marginTop: 10, lineHeight: 18 }]}>
          {store.introduction}
        </Text>
        <Line style={{ marginVertical: 20 }} />

        <Text style={styles.storeName}>Address</Text>
        <View style={styles.mapContainer}>
          <MapView
            markers={[
              {
                id: store.location._id,
                latitude: store.location.coordinates[1],
                longitude: store.location.coordinates[0],
              },
            ]}
          />
        </View>

        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
          onPress={() =>
            showLocationInMap(
              store.location.coordinates[0],
              store.location.coordinates[1],
              store.name,
            )
          }
        >
          <Text style={styles.address}>{store.address}</Text>
          <Arrow />
        </TouchableOpacity>
        <Line style={{ marginBottom: 20 }} />

        <Text style={styles.storeName}>{'Hours & info'}</Text>
        {store.business_hours &&
          store.business_hours.map((item, index) => {
            return (
              <View key={index} style={[styles.storeDetailCell]}>
                <Text style={[styles.hourInfo, item.is_today && { fontFamily: 'MaisonNeue-Bold' }]}>
                  {item.week_day}
                </Text>
                <Text style={[styles.hourInfo, item.is_today && { fontFamily: 'MaisonNeue-Bold' }]}>
                  {item.open_from} AM - {item.open_to} PM
                </Text>
              </View>
            )
          })}
      </View>
    )
  }

  const goToSearchFilter = () => {
    props.navigation.navigate('Filter', { fromScreen: 'storeDetail' })
  }

  const renderSortBar = () => {
    if (selectedIndex == 0) {
      return (
        <View style={styles.sortRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <FilterButton fromScreen="storeDetail" goToSearchFilter={goToSearchFilter} />
          </View>
        </View>
      )
    }
  }

  return (
    <SafeAreaView forceInset={{ top: 'never', bottom: 'always' }} style={styles.container}>
      <FlatList
        testID="store-list"
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        style={{ flex: 1 }}
        data={product}
        keyExtractor={(_, index) => 'key' + index}
        renderItem={({ item, index }) => (
          <ProductListCell
            key={index}
            displayFavorite={!!user.id}
            filter={productFilterOnStore}
            onPress={() => props.navigation.push('ProductDetail', { productId: item.id })}
            goal={[]}
            {...item}
          />
        )}
      />
      <CustomNavigationBar id={storeId} type="store" navigation={props.navigation} />
    </SafeAreaView>
  )
}

export default StoreDetailScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  tabContainer: {
    paddingVertical: 16,
  },
  storeInfoContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  storeName: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    color: '#12162D',
  },
  storeDetailCell: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
  },
  storeInfo: {
    color: '#5E5F72',
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
  },
  storeDetail: {
    backgroundColor: 'white',
    borderRadius: 10,
    marginHorizontal: 14,
    marginVertical: 14,
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  mapContainer: {
    height: 180,
    width: windowWidth - 14 * 2,
    marginTop: 12,
    marginLeft: -16,
  },
  sortRow: {
    width: windowWidth,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  filterButton: {
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00000019',
    borderRadius: 5,
    paddingHorizontal: 8,
    marginRight: 8,
  },
  filterText: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 12,
    color: '#5E5F71',
  },
  hourInfo: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    width: '50%',
  },
  address: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#5E5F72',
    marginVertical: 20,
  },
})
