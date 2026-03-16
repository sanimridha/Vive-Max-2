import React, { useState, useContext, useEffect } from 'react'
import { ScrollView, StyleSheet, Text, SafeAreaView } from 'react-native'
import Button from '../../../components/Button'
import { ReportStyles, CommonStyles } from '../../../assets/Styles'
import ProductChoice from '../ProductChoice'
import { Context } from '../../../contexts/Context'
import { windowHeight } from '../../../constants/Layout'
import BottomGradient from '../../../components/BottomGradient'
import _ from 'lodash'
import { MixpanelInstance } from '../../../../Analytics'
import { productTypeData } from 'app/constants/Data'

const ProductType = props => {
  const [type, setType] = useState({})
  const {
    util: { filterOnProduct },
    dispatch,
  } = useContext(Context)
  const [specific, setSpecific] = useState(filterOnProduct.product_type.specific)

  const { navigation } = props
  const mixpanel = MixpanelInstance

  useEffect(() => {
    const listener = navigation.addListener('focus', () => {
      const selectedType = _.pick(productTypeData, filterOnProduct.product_type.type)
      const selectedSpecific = filterOnProduct.product_type.specific
      _.keys(selectedType).forEach(item => {
        _.keys(selectedType[item].specific).forEach(key => {
          if (_.includes(selectedSpecific, key)) {
            selectedType[item].specific[key].isSelected = true
          } else {
            selectedType[item].specific[key].isSelected = false
          }
        })
      })
      setSpecific(selectedSpecific)
      setType(selectedType)
    })

    return listener
  }, [navigation])

  const handleButtonClick = () => {
    const savedData = {
      ...filterOnProduct,
      product_type: {
        type: _.keys(type),
        specific: [...specific],
      },
      cannabinoid: [],
    }

    mixpanel.track('ProductDiscovery_ProductType', {
      type: _.keys(type),
      specific: specific,
    })

    dispatch({
      type: 'SET_PRODUCT_FILTER',
      payload: {
        data: savedData,
      },
    })
    props.onNext()
  }

  const onProductTypeSelected = type => {
    setType(type)
  }

  const onSpecificSelected = data => {
    setSpecific(data)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>{props.title}</Text>
        <ProductChoice
          style={{ marginTop: 0.025 * windowHeight }}
          specific={specific}
          onSpecificSelected={onSpecificSelected}
          onProductSelected={onProductTypeSelected}
          product={type}
          max={3}
          fromScreen="matchesProductType"
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <Button
        style={[CommonStyles.button, { marginVertical: 20 }]}
        onClick={handleButtonClick}
        disabled={_.keys(type).length == 0}
        testID="nextButtonProductTypeScreen"
      >
        {props.action}
      </Button>
      {/* </BottomGradient> */}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
})

export default ProductType
