import React, { useContext } from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import * as Progress from 'react-native-progress'
import ProductDetailMaps from 'app/components/ProductDetailMaps'
import { windowWidth } from 'app/constants/Layout'
import { WarningIcon } from 'app/assets/Svg'
import { NavigationContext } from '@react-navigation/native'
import _ from 'lodash'
import { cannabinoidsData, scoreColor } from 'app/constants/Data'

const Terpenes = {
  PNE: 'PNE',
  MYR: 'MYR',
  LME: 'LME',
  CYE: 'CYE',
  LNL: 'LNL',
  HUM: 'HUM',
  OCM: 'OCM',
  TPE: 'TPE',
}

const TerpenesColor = {
  PNE: '#9CCD5233',
  MYR: '#FBA524',
  LME: '#F5CE3C33',
  CYE: '#EC3A8C33',
  LNL: '#A4429C33',
  HUM: '#949ED433',
  OCM: '#EF93AC33',
  TPE: '#0496D433',
}

const TerpenesLabelColor = {
  PNE: '#9CCC50',
  MYR: '#FFFFFF',
  LME: '#F6CE39',
  CYE: '#EC3A8C',
  LNL: '#A4429C',
  HUM: '#949ED4',
  OCM: '#EF93AC',
  TPE: '#0496D4',
}

const ProductDetailInfo = props => {
  const navigation = useContext(NavigationContext)
  const { product } = props
  const { strain, flavor, ratings, cannabinoid } = product
  const aroma = ratings && ratings.filter(item => item.key == 'aroma')
  const cannabinoidArray = cannabinoid ? cannabinoid.split(',') : []

  const renderInfoText = () => {
    return (
      product.introduction && (
        <View style={styles.infoTextContainer}>
          <Text style={styles.infoText}>{product.introduction}</Text>
        </View>
      )
    )
  }

  const gcd = (a, b) => {
    if (b === 0) return a

    return gcd(b, a % b)
  }

  const renderRatio = () => {
    var thc = product.THC
    var cbd = product.CBD

    if (thc && cbd) {
      if ((thc && String(thc).indexOf('.') > 0) || (cbd && String(cbd).indexOf('.') > 0)) {
        const thcDecimalLength = String(thc).length - (String(thc).indexOf('.') + 1)
        const cbdDecimalLength = String(cbd).length - (String(cbd).indexOf('.') + 1)
        const length = Math.max(thcDecimalLength, cbdDecimalLength)
        thc = thc * Math.pow(10, length)
        cbd = cbd * Math.pow(10, length)
      }

      let gcdValue = 1
      if (thc && cbd) {
        gcdValue = gcd(thc, cbd)
      }

      let angle = 0

      if (thc && cbd) {
        thc = thc / gcdValue
        cbd = cbd / gcdValue

        if (thc > cbd) {
          angle = ((thc - (thc + cbd) / 2) / 2) * (360 / (thc + cbd))
        } else if (thc < cbd) {
          angle = -((cbd - (thc + cbd) / 2) / 2) * (360 / (thc + cbd))
        }
      }

      return (
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.title}>Ratio</Text>
            <TouchableOpacity
              style={{ marginLeft: 8 }}
              onPress={() => {
                navigation.navigate('CommonInfoDetail', { title: 'Ratio' })
              }}
            >
              <WarningIcon />
            </TouchableOpacity>
          </View>

          <View style={styles.circleContainer}>
            <Text style={[styles.ratioText, { marginRight: 16 }]}>THC</Text>
            <Progress.Circle
              style={{ transform: [{ rotateZ: angle + 'deg' }] }}
              animated={false}
              size={100}
              progress={cbd && thc ? cbd / (thc + cbd) : 0}
              thickness={12}
              indeterminate={false}
              color={'rgba(131, 46, 161, 0.3)'}
              unfilledColor={'rgba(131, 46, 161, 1)'}
              borderWidth={0}
            />
            <Text style={[styles.ratioText, { marginLeft: 16 }]}>CBD</Text>
            <View style={styles.ratioValue}>
              <Text style={styles.ratioText}>
                {thc}:{cbd}
              </Text>
            </View>
          </View>
        </View>
      )
    } else {
      return <View />
    }
  }

  const renderTerpebes = () => {
    return (
      product.terpenes && (
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.title}>Terpenes</Text>
            <TouchableOpacity
              style={{ marginLeft: 8 }}
              onPress={() => {
                navigation.navigate('CommonInfoDetail', { title: 'Terpenes' })
              }}
            >
              <WarningIcon />
            </TouchableOpacity>
          </View>
          <View style={styles.terpenesContainer}>
            {Object.keys(Terpenes).map((item, index) => {
              return (
                <View
                  key={index}
                  style={[
                    styles.terpenes,
                    {
                      backgroundColor:
                        product.terpenes.indexOf(item) >= 0 ? TerpenesColor[item] : '#D6D7DA33',
                      width: (windowWidth - 30 * 2 - 14 * 4) / 4,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.terpenesText,
                      {
                        color:
                          product.terpenes.indexOf(item) >= 0
                            ? TerpenesLabelColor[item]
                            : '#5E5F7133',
                      },
                    ]}
                  >
                    {item}
                  </Text>
                </View>
              )
            })}
          </View>
        </View>
      )
    )
  }

  const renderMaps = () => (
    <View style={[styles.card, { paddingBottom: 0 }]}>
      <ProductDetailMaps navigation={props.navigation} stores={product.stores || []} {...props} />
    </View>
  )

  const renderStainAndFlavor = () => {
    const strainTypes = strain ? strain.split(',') : []
    const flavorTypes = flavor ? flavor.split(',') : []

    return (
      <View style={styles.card}>
        <Text style={[styles.title, { marginBottom: 4 }]}>Strain</Text>
        {strainTypes.length > 0 ? (
          _.values(strainTypes).map((item, index) => {
            return (
              <Text key={`${index}`} style={styles.subTitle}>
                • {item}
              </Text>
            )
          })
        ) : (
          <Text style={styles.subTitle}>No strain available for this product</Text>
        )}
        <View style={[styles.separator, { marginVertical: 16 }]} />
        <Text style={[styles.title, { marginBottom: 4 }]}>Flavor / Aroma</Text>
        {flavorTypes.length > 0 ? (
          _.values(flavorTypes).map((item, index) => {
            return (
              <Text key={`${index}`} style={styles.subTitle}>
                • {item}
              </Text>
            )
          })
        ) : (
          <Text style={styles.subTitle}>No flavor available for this product</Text>
        )}
        {renderAromaScore()}
      </View>
    )
  }

  const renderCannabinoids = () => {
    const allCannabinoids = _.keys(cannabinoidsData)
    const exsitCannabinoids = _.intersection(allCannabinoids, _.keys(product))
    const withUOM = exsitCannabinoids.length > 0
    const withCannabinoids = cannabinoidArray.length > 0
    const servingType = product.product_type && product.product_type.serving_size.servingType
    const pickedData = withCannabinoids && withUOM ? exsitCannabinoids : cannabinoidArray

    return (
      <View style={styles.card}>
        <Text style={[styles.title, { marginBottom: withUOM ? 16 : 4 }]}>
          {withUOM && servingType
            ? 'Cannabinoids per ' + servingType
            : withCannabinoids
            ? 'Cannabinoids present'
            : 'Cannabinoids'}
        </Text>
        {withUOM || withCannabinoids ? (
          _.values(pickedData).map((item, index) => {
            return (
              <View key={String(index)}>
                <View style={styles.separator} />
                <View style={[styles.cannabinoids, { marginVertical: 8 }]}>
                  <Text style={styles.subTitle}>{item}</Text>
                  {withUOM && (
                    <Text style={[styles.subTitle, { color: '#12162D' }]}>{product[item]}mg</Text>
                  )}
                </View>
              </View>
            )
          })
        ) : (
          <Text style={styles.subTitle}>No cannabinoid available for this product</Text>
        )}
      </View>
    )
  }

  const renderAromaScore = () => {
    if (aroma && aroma.length > 0) {
      const score = aroma[0].score && aroma[0].score.toFixed(1)
      if (score) {
        return (
          <>
            <View style={[styles.separator, { marginVertical: 16 }]} />
            <View style={styles.aroma}>
              <Text style={styles.aromaRatingTitle}>Flavor / Aroma Rating ({aroma[0].count})</Text>
              <Text style={styles.aromaScore}>{score}</Text>
            </View>
            <Progress.Bar
              progress={score / 10}
              width={windowWidth - 30 * 2}
              height={3}
              color={scoreColor[Math.ceil(score) - 1]}
              borderWidth={0}
              borderRadius={4}
            />
          </>
        )
      }
    }

    return <View />
  }

  return (
    <View style={styles.container}>
      {renderInfoText()}
      {renderStainAndFlavor()}
      {renderCannabinoids()}
    </View>
  )
}

export default ProductDetailInfo

const styles = StyleSheet.create({
  container: {
    paddingTop: 16,
  },
  infoTextContainer: {
    paddingBottom: 13,
    paddingHorizontal: 20,
  },
  infoText: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    color: '#5E5F72',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 19,
    shadowColor: 'rgba(172, 192, 214, 0.085)',
    paddingVertical: 15,
    paddingHorizontal: 16,
    marginHorizontal: 14,
    marginBottom: 12,
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    color: '#12162D',
    lineHeight: 27,
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 28,
    color: '#5E5F72',
  },
  ratioText: {
    fontFamily: 'MaisonNeue-Bold',
    color: '#12162D',
    fontSize: 16,
    lineHeight: 20,
  },
  circleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  ratioValue: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  terpenesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: 'white',
    marginTop: 20,
  },
  terpenes: {
    marginRight: 14,
    marginBottom: 12,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
  },
  terpenesText: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: '#EDEDED',
  },
  cannabinoids: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  aroma: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },
  aromaScore: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 14,
    color: '#12162D',
    lineHeight: 20,
  },
  aromaRatingTitle: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 12,
    lineHeight: 20,
    color: '#5E5F71',
  },
})
