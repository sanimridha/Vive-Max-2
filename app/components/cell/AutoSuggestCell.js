import React, { useContext } from 'react'
import { StyleSheet, View, TouchableOpacity, Text } from 'react-native'
import FastImage from 'react-native-fast-image'
import { productTypeData } from 'app/constants/Data'
import { NavigationContext } from '@react-navigation/native'
import { initialFilterState } from 'app/reducers/rootReducer'
import { Context } from 'app/contexts/Context'
import _ from 'lodash'
import { MixpanelInstance } from '../../../Analytics'

const AutoSuggestCell = props => {
  const { dispatch } = useContext(Context)
  const { name, covers, brand_name, category, specific_type, objectID, type } = props
  const brandName = brand_name && brand_name.charAt(0).toUpperCase() + brand_name.slice(1)
  const specific = category && productTypeData[category].specific
  const specificName = specific && specific[specific_type] && specific[specific_type].name
  const navigation = useContext(NavigationContext)
  const mixpanel = MixpanelInstance

  const onPress = () => {
    switch (type) {
      case 'product':
        mixpanel.track('Search_ProductDetail', { brand: brand_name, product: name })
        navigation.push('ProductDetail', { productId: objectID })
        break
      case 'brand':
        resetFilter()
        mixpanel.track('Search_BrandDetail', { brand: name })
        navigation.push('BrandDetail', { brandId: objectID })
        break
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

  const renderSubtitle = () => {
    switch (type) {
      case 'product':
        return (
          <Text style={styles.type} numberOfLines={1} ellipsizeMode="tail">
            {_.join([brandName, specificName], ' • ')}
          </Text>
        )
      case 'brand':
        return <Text style={styles.type}>Brand</Text>
    }
  }

  return (
    <TouchableOpacity style={styles.listCell} onPress={() => onPress()}>
      <FastImage
        style={styles.icon}
        source={{ uri: covers[0].link }}
        resizeMode={FastImage.resizeMode.contain}
      />
      <View style={styles.textContainer}>
        <Text style={styles.name}>{name}</Text>
        {renderSubtitle()}
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  listCell: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#EDEDED',
  },
  icon: {
    width: 48,
    height: 48,
    marginRight: 11,
  },
  textContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  name: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    lineHeight: 21,
    color: '#12162D',
  },
  type: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    lineHeight: 12,
    color: '#5E5F72',
    marginTop: 6,
  },
})

export default AutoSuggestCell
