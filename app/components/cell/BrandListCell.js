import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import { Arrow } from 'app/assets/Svg'
import FastImage from 'react-native-fast-image'

const BrandListCell = props => {
  const { covers, name, onPress, introduction, company } = props

  return (
    <TouchableOpacity onPress={() => onPress && onPress()}>
      <View style={styles.content}>
        <FastImage
          style={styles.icon}
          source={{ uri: covers[0].link }}
          resizeMode={FastImage.resizeMode.contain}
        />
        <View style={styles.textContainer}>
          <Text style={styles.name}>{name}</Text>
          {company && <Text style={styles.company}>{company}</Text>}
          <Text style={styles.introduction} numberOfLines={1} ellipsizeMode="tail">
            {introduction}
          </Text>
        </View>
        <Arrow />
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 10,
    marginHorizontal: 17,
    marginBottom: 8,
    alignItems: 'center',
    paddingRight: 16,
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
    marginRight: 5,
    marginBottom: 11,
  },
  name: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    lineHeight: 21,
    color: '#12162D',
  },
  introduction: {
    fontSize: 12,
    fontFamily: 'MaisonNeue-Book',
    color: '#5E5F72',
    lineHeight: 20,
    marginTop: 6,
  },
  company: {
    fontSize: 14,
    fontFamily: 'MaisonNeue-Book',
    color: '#5E5F72',
    lineHeight: 20,
  },
})

export default BrandListCell
