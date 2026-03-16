import React, { useContext } from 'react'
import { StyleSheet, View, Text } from 'react-native'
import { productTypeData } from 'app/constants/Data'
import { NavigationContext } from '@react-navigation/native'
import { initialFilterState } from 'app/reducers/rootReducer'
import { Context } from 'app/contexts/Context'

const ProductDetailCard = props => {
  const { product } = props
  const navigation = useContext(NavigationContext)
  const { dispatch } = useContext(Context)

  const strainType = () => {
    const strainType = product.strain_type
    if (strainType) {
      return strainType.charAt(0).toUpperCase() + strainType.slice(1)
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

  const brandNamePressed = () => {
    resetFilter()
    navigation.push('BrandDetail', { brandId: product.brand })
  }

  const specificName = () => {
    if (product.product_type) {
      const specific = productTypeData[product.product_type.type].specific
      if (specific[product.product_type.specific]) {
        return specific[product.product_type.specific].name
      }
    }

    return ''
  }

  const getServingType = () => {
    if (product.product_type) {
      const typeData = productTypeData[product.product_type.type]
      const specific = typeData.specific[product.product_type.specific]

      return specific.servingType
    }

    return ''
  }

  return (
    <View style={styles.container}>
      <Text style={styles.productName}>{product.name}</Text>
      {product.product_type && (
        <Text style={styles.productType}>
          {specificName()}
          {strainType() && (
            <Text style={styles.redText}>
              {' • '}
              {strainType()}
            </Text>
          )}
          {!product.brand ? (
            <Text style={styles.productType}>
              {' • '}
              {product.brand_name}
            </Text>
          ) : (
            <Text style={{ color: '#832EA1' }} onPress={brandNamePressed}>
              {' • '}
              {product.brand_name}
            </Text>
          )}
        </Text>
      )}
      {product.min_price && (
        <Text style={styles.time}>
          Starting at ${product.min_price} per {getServingType()}
        </Text>
      )}
    </View>
  )
}

export default ProductDetailCard

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingVertical: 23,
    borderRadius: 10,
    shadowColor: 'rgba(174, 192, 214, 0.085)',
    shadowRadius: 19,
    shadowOffset: { width: 0, height: 12 },
  },
  productName: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    color: '#12162D',
    lineHeight: 28,
  },
  productType: {
    marginTop: 4,
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    lineHeight: 20,
  },
  time: {
    marginTop: 4,
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 14,
    color: '#5E5F72',
    lineHeight: 20,
  },
  redText: {
    color: 'rgb(254, 61, 27)',
  },
})
