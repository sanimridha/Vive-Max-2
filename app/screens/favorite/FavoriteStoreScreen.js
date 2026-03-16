import React, { useState, useEffect } from 'react'
import { View, StyleSheet, FlatList } from 'react-native'
import axios from 'app/model/axios'
import StoreListCell from 'app/components/cell/StoreListCell'

const FavoriteStoreScreen = props => {
  const [stores, setStores] = useState([])

  useEffect(() => {
    const listener = props.navigation.addListener('focus', () => {
      fetchFavoriteStores()
    })

    return listener
  }, [])

  const fetchFavoriteStores = async () => {
    try {
      const response = await axios.get('/favourite/store')
      setStores(response.data.store.map(item => item.store))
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
            testID="store-list-cell"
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

export default FavoriteStoreScreen
