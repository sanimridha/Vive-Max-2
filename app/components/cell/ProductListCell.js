import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import { productTypeData, goalShortName, goalIcon } from 'app/constants/Data'
import FavoriteButton from 'app/components/FavoriteButton'
import { scoreColor } from 'app/constants/Data'
import FastImage from 'react-native-fast-image'
import _ from 'lodash'
import { StarIcon } from 'app/assets/Svg'
import { checkProductKeys } from 'app/utils/Product'

const ProductListCell = props => {
  const { displayFavorite = true, filter, category, specific_type } = props
  const { covers, onPress, name, product_type, score, id, objectID, brand_name } = props
  const specific =
    (product_type && productTypeData[product_type.type].specific) ||
    (category && productTypeData[category].specific)
  const specificName =
    (product_type && specific[product_type.specific] && specific[product_type.specific].name) ||
    (specific && specific[specific_type] && specific[specific_type].name)
  const displayScore = filter.goal.length != 0
  const brandName = brand_name && brand_name.charAt(0).toUpperCase() + brand_name.slice(1)

  const kFormatter = num => {
    return Math.abs(num) > 999
      ? Math.sign(num) * (Math.abs(num) / 1000).toFixed(1) + 'k'
      : Math.sign(num) * Math.abs(num)
  }

  const renderGoalScore = () => {
    let hasRatings = false
    if (displayScore) {
      filter.goal.forEach(item => {
        if (checkProductKeys(score, item)) {
          hasRatings = true
        }
      })
    }
    if (!hasRatings) {
      return (
        <View style={styles.goalContainer}>
          <View style={styles.goalIcon}>
            <StarIcon />
          </View>
          <Text style={styles.noRatingText}>Be the first to rate this product</Text>
        </View>
      )
    }

    return (
      displayScore &&
      hasRatings &&
      filter.goal.map((item, index) => {
        const Icon = goalIcon(item)
        const color = checkProductKeys(score, item)
          ? scoreColor[Math.ceil(score[item].avg - 1)]
          : scoreColor[Math.ceil(0)]

        return (
          <View key={`${index}`} style={styles.rankLabel}>
            <View style={styles.goalContainer}>
              <Icon scale={0.3} fill="#5E5F71" />
              <Text style={styles.key}>{goalShortName[item]}</Text>
            </View>
            <Text>
              <Text style={[styles.goalRank, { color: color }]}>
                {checkProductKeys(score, item) ? score[item].avg.toFixed(2) : 0}
              </Text>
              <Text style={styles.goalTotal}>
                ({checkProductKeys(score, item, 'count') ? kFormatter(score[item].count) : 0})
              </Text>
            </Text>
          </View>
        )
      })
    )
  }

  return (
    <TouchableOpacity style={styles.listCell} onPress={() => onPress && onPress()}>
      <View style={styles.content}>
        <FastImage
          style={styles.icon}
          source={{ uri: covers[0].link }}
          resizeMode={FastImage.resizeMode.contain}
        />
        <View style={styles.textContainer}>
          <View style={styles.top}>
            <View>
              <Text style={styles.name} numberOfLines={2} ellipsizeMode="tail">
                {name}
              </Text>
            </View>
          </View>
          <Text style={styles.type} numberOfLines={1} ellipsizeMode="tail">
            {_.join([brandName, specificName], ' • ')}
          </Text>
          {score && displayScore && <View style={styles.subContainer}>{renderGoalScore()}</View>}
          {!displayScore && (
            <Text style={[styles.key, { marginTop: 6 }]}>Use the filter to refine goals</Text>
          )}
        </View>
        {displayFavorite && (
          <FavoriteButton style={styles.favorite} id={id || objectID} type="product" onCell />
        )}
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  listCell: {
    shadowColor: 'rgba(174, 192, 214, 0.0851449)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 19,
    marginBottom: 8,
    marginHorizontal: 17,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  icon: {
    width: 90,
    height: 90,
    margin: 15,
  },
  textContainer: {
    flex: 1,
    flexDirection: 'column',
    marginTop: 16,
    marginBottom: 11,
    paddingRight: 5,
  },
  subContainer: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 6,
  },
  rankLabel: {
    flex: 1,
    flexDirection: 'column',
  },
  name: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    lineHeight: 21,
    color: '#12162D',
    marginRight: 50,
  },
  type: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    lineHeight: 20,
    color: '#5E5F72',
    marginTop: 6,
  },
  key: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 10,
    lineHeight: 18,
    color: '#5E5F71',
    paddingTop: 2,
    marginLeft: 3,
  },
  goalRank: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 10,
    lineHeight: 20,
  },
  goalTotal: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 10,
    lineHeight: 20,
    color: '#5E5F71',
    opacity: 0.6,
  },
  favorite: {
    position: 'absolute',
    top: 22,
    right: 10,
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalIcon: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  noRatingText: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 11,
    lineHeight: 18,
    color: '#5E5F71',
    marginLeft: 4,
  },
})

export default ProductListCell
