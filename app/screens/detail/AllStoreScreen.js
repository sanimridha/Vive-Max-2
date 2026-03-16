import React, { useState, useEffect } from 'react'
import { View, StyleSheet, FlatList } from 'react-native'
import axios from 'app/model/axios'
import StoreListCell from 'app/components/cell/StoreListCell'
import moment from 'moment'

const AllStoreScreen = props => {
  const { route, navigation } = props
  const { type, productId, brandId } = route.params
  const [stores, setStores] = useState(route.params['stores'] || [])

  useEffect(() => {
    switch (type) {
      case 'product':
        fetchProductStores()
        break
      case 'brand':
        fetchBrandStores()
        break
      default:
        break
    }
  }, [])

  const fetchProductStores = async () => {
    try {
      const response = await axios.get(
        `/product/${productId}/stores?scope_switch=false&now=${moment().format(
          'YYYY-MM-DD HH:mm:ss',
        )}`,
      )

      setStores(response.data.stores)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchBrandStores = async () => {
    try {
      const response = await axios.get(
        `/brand/${brandId}/stores?now=${moment().format('YYYY-MM-DD HH:mm:ss')}`,
      )
      setStores(response.data.stores)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <View style={styles.container}>
      <FlatList
        testID="store-list"
        style={{ flex: 1, marginTop: 16 }}
        data={stores}
        keyExtractor={(_, index) => 'key' + index}
        renderItem={({ item, index }) => (
          <StoreListCell
            testID={`store-${item.id}`}
            key={index}
            onPress={() => props.navigation.push('StoreDetail', { storeId: item.id })}
            {...item}
          />
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F5F9',
    flex: 1,
  },
})

export default AllStoreScreen
