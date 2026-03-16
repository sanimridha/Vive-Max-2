import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import { windowWidth } from 'app/constants/Layout'
import { RightArrow } from 'app/assets/Svg'
import MapView from 'app/components/MapView'
import StoreListCell from 'app/components/cell/StoreListCell'

const ProductDetailMaps = props => {
  const filterMarkers = () => {
    return props.stores.map(item => {
      return {
        id: item.location._id,
        latitude: item.location.coordinates[1],
        longitude: item.location.coordinates[0],
      }
    })
  }

  const renderNearbyStores = () => {
    return props.stores.map((store, index) => {
      return (
        <StoreListCell
          key={index}
          onPress={() => props.navigation.push('StoreDetail', { storeId: store.id })}
          {...store}
          plainStyle={true}
        />
      )
    })
  }

  const renderSeeAllStores = () => {
    return (
      <TouchableOpacity
        style={styles.seeAll}
        onPress={() => props.navigation.push('AllStore', { stores: props.stores })}
      >
        <Text style={styles.seeAllText}>See All Stores</Text>
        <RightArrow tintColor="#832EA1" />
      </TouchableOpacity>
    )
  }

  const render = () => {
    const markers = filterMarkers()

    return (
      <View>
        <Text style={styles.title}>
          {markers && markers.length > 0 ? 'Stores Near You' : 'No Stores Near You'}
        </Text>
        {markers && markers.length > 0 && (
          <View style={styles.mapContainer}>
            <MapView markers={markers} />
          </View>
        )}
        <View style={{ marginHorizontal: -16 }}>{renderNearbyStores()}</View>
        {renderSeeAllStores()}
      </View>
    )
  }

  return render()
}

export default ProductDetailMaps

const styles = StyleSheet.create({
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    color: '#12162D',
    lineHeight: 27,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mapContainer: {
    height: 180,
    width: windowWidth - 14 * 2,
    marginTop: 12,
    marginLeft: -16,
  },
  seeAll: {
    height: 47,
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 13,
    color: '#832EA1',
    fontFamily: 'MaisonNeue-Bold',
    marginRight: 8,
  },
})
