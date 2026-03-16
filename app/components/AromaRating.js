import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import aromaActive from '../assets/images/aromaActive.png'
import aromaEmpty from '../assets/images/aromaEmpty.png'
import tasteActive from '../assets/images/tasteActive.png'
import tasteEmpty from '../assets/images/tasteEmpty.png'

const AromaRating = ({ score, type }) => {
  if (!score) return <View />
  const tasteItem = ['drink', 'edibles'].includes(type)

  const ratingConstructor = [0, 1, 2, 3, 4].map(item => {
    const equivalent = 2 * item
    const _style = tasteItem ? styles.imageTaste : styles.imageAroma
    return score.avg > equivalent ? (
      <Image style={_style} source={tasteItem ? tasteActive : aromaActive} />
    ) : (
      <Image style={_style} source={tasteItem ? tasteEmpty : aromaEmpty} />
    )
  })

  return (
    <View style={styles.aromeContainer}>
      <Text style={styles.aromaText}>{tasteItem ? 'Taste' : 'Aroma'} Rating</Text>
      <View style={styles.ratingIconWrapper}>{ratingConstructor}</View>
    </View>
  )
}

export default AromaRating

const styles = StyleSheet.create({
  aromaText: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    lineHeight: 20,
  },
  aromeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  ratingIconWrapper: {
    flexDirection: 'row',
    marginLeft: 8,
  },
  imageTaste: {
    resizeMode: 'contain',
    width: 18,
    marginRight: 3,
  },
  imageAroma: {
    width: 16,
    height: 16,
  },
})
