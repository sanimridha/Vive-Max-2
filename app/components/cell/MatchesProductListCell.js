import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native'
import { productTypeData } from 'app/constants/Data'
import FavoriteButton from 'app/components/FavoriteButton'
import FastImage from 'react-native-fast-image'
import _ from 'lodash'
import NinetySeven from 'app/assets/images/ninetyseven.png'
import AromaRating from '../AromaRating'

const MatchesProductListCell = props => {
  const { displayFavorite = true, filter, category, specific_type } = props
  const { covers, onPress, name, product_type, score, id, objectID, brand_name, percentage_match } =
    props
  const specific =
    (product_type && productTypeData[product_type.type].specific) ||
    (category && productTypeData[category].specific)
  const specificName =
    (product_type && specific[product_type.specific] && specific[product_type.specific].name) ||
    (specific && specific[specific_type] && specific[specific_type].name)
  const brandName = brand_name && brand_name.charAt(0).toUpperCase() + brand_name.slice(1)

  return (
    <TouchableOpacity
      style={styles.listCell}
      onPress={() => onPress && onPress()}
      testID={`product cell`}
    >
      <View style={styles.content}>
        {percentage_match && (
          <>
            <View style={styles.roundContainer}>
              <Text style={styles.percentageText}>{percentage_match?.toFixed()}%</Text>
            </View>
            <Image style={styles.image} source={NinetySeven} />
          </>
        )}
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
          <AromaRating score={score?.aroma} type={product_type?.type} />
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
    marginBottom: 10,
    marginHorizontal: 17,
    marginTop: 7,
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
    marginLeft: 20,
    marginTop: 20,
  },
  textContainer: {
    flex: 1,
    flexDirection: 'column',
    marginTop: 16,
    marginBottom: 11,
    paddingRight: 5,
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
  image: {
    position: 'absolute',
    top: 0,
    left: -8,
    opacity: 0.15,
    height: 47,
    width: 47,
    zIndex: 1,
  },
  roundContainer: {
    height: 37,
    width: 37,
    left: -3,
    borderRadius: 40,
    backgroundColor: '#781496',
    position: 'absolute',
    top: 5,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  percentageText: {
    color: 'white',
    fontWeight: 'bold',
  },
})

export default MatchesProductListCell
