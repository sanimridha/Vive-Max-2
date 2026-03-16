import React, { useState, useEffect, useContext } from 'react'
import { StyleSheet, FlatList, SafeAreaView } from 'react-native'
import BrandListCell from 'app/components/cell/BrandListCell'
import { isBanned } from 'app/utils/Validation'
import { Context } from 'app/contexts/Context'
import { initialFilterState } from 'app/reducers/rootReducer'
import { postFavouriteBrand } from 'app/services/BrandApi'

const FavoriteBrandScreen = props => {
  const [brands, setBrands] = useState([])
  const { dispatch } = useContext(Context)

  const { navigation } = props

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchFavoriteBrands()
    })

    return unsubscribe
  }, [navigation])

  const fetchFavoriteBrands = async () => {
    try {
      const response = await postFavouriteBrand({})
      setBrands(response.data.brand.map(item => item.brand))
    } catch (error) {
      if (isBanned(error.response, props, dispatch)) return
      console.log(error)
    }
  }

  const resetFilter = () => {
    dispatch({
      type: 'SET_BRAND_FILTER',
      payload: {
        data: initialFilterState,
      },
    })
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        testID="brand-list"
        style={{ flex: 1, marginTop: 16 }}
        data={brands}
        keyExtractor={(_, index) => 'key' + index}
        renderItem={({ item, index }) => (
          <BrandListCell
            testID="brand-list-cell"
            key={index}
            onPress={() => {
              resetFilter(), props.navigation.push('BrandDetail', { brandId: item.id })
            }}
            {...item}
          />
        )}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
})

export default FavoriteBrandScreen
