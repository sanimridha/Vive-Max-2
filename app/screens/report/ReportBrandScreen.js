import React, { useState, useContext, useEffect } from 'react'
import { StyleSheet, View, ScrollView, Text, TouchableOpacity, SafeAreaView } from 'react-native'
import { getProductUrl } from 'app/utils/Product'
import Button from '../../components/Button'
import RemindLabel from '../../components/RemindLabel'
import ProgressBar from '../../components/ProgressBar'
import { Context } from '../../contexts/Context'
import { CommonStyles } from '../../assets/Styles'
import BottomGradient from '../../components/BottomGradient'
import { cannabinoidsData, productTypeData } from '../../constants/Data'
import Puff from './serving/Puff'
import Piece from './serving/Piece'
import Bottle from './serving/Bottle'
import Mg from './serving/Mg'
import Patch from './serving/Patch'
import Pill from './serving/Pill'
import Dab from './serving/Dab'
import _ from 'lodash'
import SeeAllCannabinoidsModal from './SeeAllCannabinoidsModal'
import { MixpanelInstance } from '../../../Analytics'
import FastImage from 'react-native-fast-image'
import { ProductImage } from '../../../app/assets/Svg'

const mixpanel = MixpanelInstance

const ReportBrandScreen = props => {
  const context = useContext(Context)
  const [brand, setBrand] = useState()
  const [product, setProduct] = useState()
  const [serving, setServing] = useState()
  const [currentCannabinoids, setCurrentCannabinoids] = useState({})
  const [modalVisible, setModalVisible] = useState(false)

  useEffect(() => {
    const item = context.report.product
    const brand = context.report.brand
    setBrand(brand)
    setProduct(item)
    initServingSize(item)
  }, [])

  const handleButtonClick = () => {
    const payload = {
      brand: brand,
      product: product,
      serving_size: serving,
      product_type: {
        ...product.product_type,
        serving_size: undefined,
      },
      device: undefined,
    }
    context.dispatch({
      type: 'SET_DATA',
      payload: payload,
    })

    mixpanel.track('SubmitReport_Product', {
      ...payload,
      brand: brand.name,
      product: product.name,
    })
    if (product.product_type.type == 'flowerSmoke' && product.product_type.specific != 'preRolls') {
      props.navigation.navigate('ReportDevice')
    } else {
      props.navigation.navigate('ReportHelpAchieveGoal')
    }
  }

  const initServingSize = product => {
    const allCannabinoids = _.keys(cannabinoidsData)
    const exsitCannabinoids = _.intersection(allCannabinoids, _.keys(product))
    const temp = exsitCannabinoids
      .map(item => {
        return { [item]: product[item] }
      })
      .sort((a, b) => {
        return _.values(b)[0] - _.values(a)[0]
      })
    const sortedCannabinoids = _.sortBy(temp, allCannabinoids)
    const slicedCannabinoids = _.sortBy(temp.slice(0, 2), allCannabinoids)

    setCurrentCannabinoids(sortedCannabinoids)
    const cannabinoids = _.assign({}, ...slicedCannabinoids)

    var threeTimesCannabinoids = _.cloneDeep(cannabinoids)
    _.keys(threeTimesCannabinoids).map(key => {
      threeTimesCannabinoids[key] = parseFloat((3 * threeTimesCannabinoids[key]).toFixed(1))
    })

    const { serving_size } = product.product_type
    if (!serving_size) {
      setServing({
        integer: 1,
        ...cannabinoids,
      })

      return
    }

    const servingType = serving_size.servingType

    switch (servingType) {
      case 'Puff':
        setServing({
          integer: 3,
          ...threeTimesCannabinoids,
        })
        break
      case 'Piece':
        setServing({
          integer: 1,
          ...cannabinoids,
        })
        break
      case 'Pill':
        setServing({
          integer: 1,
          ...cannabinoids,
        })
        break
      case 'mg':
        setServing({
          ...cannabinoids,
        })
        break
      case 'Bottle':
        setServing({
          integer: 1,
          ...cannabinoids,
        })
        break
      case 'Patch':
        setServing({
          integer: 1,
          ...cannabinoids,
        })
        break
      case 'Dab':
        setServing({
          integer: 3,
          ...threeTimesCannabinoids,
        })
        break
    }
  }

  const renderServingSize = () => {
    const allCannabinoids = _.keys(cannabinoidsData)
    const exsitCannabinoids = _.intersection(allCannabinoids, _.keys(product))
    const cannabinoids = _.sortBy(
      exsitCannabinoids
        .map(item => {
          return { [item]: product[item] }
        })
        .sort((a, b) => {
          return _.values(b)[0] - _.values(a)[0]
        })
        .slice(0, 2),
      allCannabinoids,
    )
    var unit = ''
    if (cannabinoids.length >= 2) {
      unit = _.keys(cannabinoids[0])[0] + '/' + _.keys(cannabinoids[1])[0]
    } else {
      unit = _.keys(cannabinoids[0])[0]
    }

    const { serving_size, type } = product.product_type //"dontknow"
    if (!serving_size) {
      return (
        <Piece
          onChange={serving => setServing(serving)}
          product={product}
          cannabinoids={cannabinoids}
          unit={unit}
        />
      )
    }

    const servingType = serving_size.servingType
    switch (servingType) {
      case 'Puff':
        return (
          <Puff
            onChange={serving => setServing(serving)}
            product={product}
            cannabinoids={cannabinoids}
          />
        )

      case 'Piece':
        return (
          <Piece
            onChange={serving => setServing(serving)}
            product={product}
            cannabinoids={cannabinoids}
            unit={unit}
          />
        )
      case 'Pill':
        return (
          <Pill
            onChange={serving => setServing(serving)}
            product={product}
            cannabinoids={cannabinoids}
            unit={unit}
          />
        )
      case 'mg':
        return (
          <Mg
            onChange={serving => setServing(serving)}
            product={product}
            cannabinoids={cannabinoids}
            unit={unit}
          />
        )
      case 'Bottle':
        return (
          <Bottle
            onChange={serving => setServing(serving)}
            product={product}
            cannabinoids={cannabinoids}
            unit={unit}
          />
        )
      case 'Patch':
        return (
          <Patch
            onChange={serving => setServing(serving)}
            product={product}
            cannabinoids={cannabinoids}
            unit={unit}
          />
        )
      case 'Dab':
        return (
          <Dab
            onChange={serving => setServing(serving)}
            product={product}
            cannabinoids={cannabinoids}
          />
        )
    }
  }

  const renderSeeAllCannabinoids = () => {
    return (
      <TouchableOpacity
        onPress={() => {
          setModalVisible(true)
        }}
      >
        <Text style={styles.seeAll}>+ See all cannabinoids</Text>
      </TouchableOpacity>
    )
  }

  const renderDose = () => {
    return (
      <View>
        {product && renderServingSize()}
        {currentCannabinoids.length > 2 && renderSeeAllCannabinoids()}
      </View>
    )
  }

  const renderProductDetails = () => {
    const { name, covers, brand_name, product_type, category, specific_type } = product
    const brandName = brand_name && brand_name.charAt(0).toUpperCase() + brand_name.slice(1)
    const specific =
      (product_type && productTypeData[product_type.type].specific) ||
      (category && productTypeData[category].specific)
    const specificName =
      (product_type && specific[product_type.specific] && specific[product_type.specific].name) ||
      (specific && specific[specific_type] && specific[specific_type].name)
    const coverImageLink = getProductUrl(covers)

    return (
      <View style={styles.productInfo}>
        <Text style={styles.yourSelection}>Your selection</Text>
        {coverImageLink ? (
          <FastImage
            style={styles.icon}
            source={{ uri: coverImageLink }}
            resizeMode={FastImage.resizeMode.contain}
          />
        ) : (
          <ProductImage width="214" height="214" scale={6.7} />
        )}
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.type} numberOfLines={1} ellipsizeMode="tail">
          {_.join([brandName, specificName], ' • ')}
        </Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={3 / 13} />
      <ScrollView
        keyboardShouldPersistTaps="always"
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {product && renderProductDetails()}
        {renderDose()}
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'Product'} {...props} />
      <Button
        style={CommonStyles.button}
        onClick={handleButtonClick}
        disabled={
          brand == undefined ||
          product == undefined ||
          (serving.integer == 0 && 'fraction' in serving == false)
        }
      >
        BEGIN REPORT
      </Button>
      {/* </BottomGradient> */}
      <SeeAllCannabinoidsModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        data={currentCannabinoids}
      />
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
    paddingTop: 37,
    marginBottom: -30,
  },
  seeAll: {
    marginVertical: 20,
    fontFamily: 'MaisonNeue-Medium',
    color: '#832EA1',
  },
  dose: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
  },
  prompt: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#5E5F71',
    marginVertical: 15,
  },
  yourSelection: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#12162D',
    marginBottom: 14,
  },
  productInfo: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 214,
    height: 214,
  },
  type: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 14,
    color: '#5E5F72',
  },
  name: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 24,
    lineHeight: 24,
    color: '#12162D',
    marginVertical: 14,
    textAlign: 'center',
  },
})

export default ReportBrandScreen
