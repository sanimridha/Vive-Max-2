import React, { useContext } from 'react'
import { StyleSheet, View, TouchableOpacity, Text } from 'react-native'
import FastImage from 'react-native-fast-image'
import { productTypeData } from 'app/constants/Data'
import _ from 'lodash'
import { Arrow } from 'app/assets/Svg'
import { NavigationContext } from '@react-navigation/native'
import { Context } from 'app/contexts/Context'
import { MixpanelInstance } from '../../../Analytics'

const RecentlySubmitCell = props => {
  const {
    name,
    covers,
    brand_name,
    product_type,
    category,
    specific_type,
    brand,
    serving_size,
    objectID,
    id,
    listType,
  } = props
  const brandName = brand_name && brand_name.charAt(0).toUpperCase() + brand_name.slice(1)
  const specific =
    (product_type && productTypeData[product_type.type].specific) ||
    (category && productTypeData[category].specific)
  const specificName =
    (product_type && specific[product_type.specific] && specific[product_type.specific].name) ||
    (specific && specific[specific_type] && specific[specific_type].name)
  const navigation = useContext(NavigationContext)
  const { dispatch } = useContext(Context)
  const mixpanel = MixpanelInstance

  const onPress = () => {
    const productType = (product_type && product_type) || {
      type: category,
      specific: specific_type,
      serving_size: serving_size,
    }

    dispatch({
      type: 'SET_DATA',
      payload: {
        product_type: productType,
        brand: { id: brand, name: brand_name },
        product: { ...props, product_type: productType, id: id || objectID },
      },
    })

    mixpanel.track('SubmitReport_RecentSubmit', { brand: brand_name, product: name })
    navigation.navigate('ReportBrand')
  }

  const renderSubtitle = () => {
    return (
      <Text style={styles.type} numberOfLines={1} ellipsizeMode="tail">
        {_.join([brandName, specificName], ' • ')}
      </Text>
    )
  }

  return (
    <>
      {listType == 'unrated' ? (
        <TouchableOpacity style={styles.unratedListCell} onPress={() => onPress()}>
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
      ) : (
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
          <Arrow />
        </TouchableOpacity>
      )}
    </>
  )
}

const styles = StyleSheet.create({
  listCell: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    alignItems: 'center',
    paddingLeft: 14,
    paddingRight: 25,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#EDEDED',
  },
  unratedListCell: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#e2dae5',
    alignItems: 'center',
    paddingLeft: 14,
    paddingRight: 25,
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
    marginRight: 10,
  },
  type: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    lineHeight: 12,
    color: '#5E5F72',
    marginTop: 6,
  },
})

export default RecentlySubmitCell
