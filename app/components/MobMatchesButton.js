import React from 'react'
import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import { RightArrow2 } from '../assets/Svg'
import MobMatchesIcon from '../assets/images/MobMatchesIcon.png'

const MobMatchesButton = props => {
  const { onPress } = props

  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress()} testID="matchesButton">
      <Image style={styles.icon} source={MobMatchesIcon} />
      <View style={styles.left}>
        <View style={styles.row}>
          <Text style={styles.title}>Matches</Text>
          <View style={styles.betaWrapper}>
            <Text style={styles.betaText}>beta</Text>
          </View>
        </View>
        <Text style={styles.subTitle}>Find the best products for your goals</Text>
      </View>
      <View style={styles.alignSelf}>
        <RightArrow2 />
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingLeft: 27,
    paddingRight: 18,
    paddingVertical: 19,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 10,
    backgroundColor: '#fff',
    marginVertical: 7,
    marginHorizontal: 14,
    shadowOpacity: 1,
    shadowColor: 'rgba(174, 192, 214, 0.0851)',
    shadowRadius: 19,
    shadowOffset: {
      width: 0,
      height: 12,
    },
  },
  left: {
    flex: 1,
    marginRight: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    color: '#12162D',
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    marginTop: 4,
    lineHeight: 20,
    maxWidth: 177,
  },
  tip: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 10,
    opacity: 0.8,
    color: '#5E5F72',
    marginTop: 11,
  },
  icon: {
    marginRight: 16,
    height: 62,
    width: 62,
  },
  betaWrapper: {
    marginLeft: 12,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(131, 46, 161, 0.1)',
    borderRadius: 4,
  },
  betaText: {
    color: '#832EA1',
    fontWeight: '400',
  },
  alignSelf: {
    alignSelf: 'flex-start',
  },
})

export default MobMatchesButton
