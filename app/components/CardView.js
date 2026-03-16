import React from 'react'
import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import { WarningIcon, RightArrow2 } from '../assets/Svg'

const CardView = props => {
  const { onPress, index, title, subTitle, navigation, icon, warningIconVisible = true } = props

  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(index)}>
      <Image style={styles.icon} source={icon} />
      <View style={styles.left}>
        <View style={styles.row}>
          <Text style={styles.title}>{title}</Text>
          {warningIconVisible && (
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('CommonInfoWebView', { title: title })
              }}
            >
              <WarningIcon />
            </TouchableOpacity>
          )}
        </View>
        {subTitle && <Text style={styles.subTitle}>{subTitle}</Text>}
      </View>
      <RightArrow2 />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingLeft: 24,
    paddingRight: 18,
    paddingVertical: 26,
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
    marginRight: 11,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    color: '#12162D',
    marginRight: 6,
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    marginTop: 8,
    lineHeight: 20,
  },
  tip: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 10,
    opacity: 0.8,
    color: '#5E5F72',
    marginTop: 11,
  },
  icon: {
    marginRight: 22,
    height: 51,
    width: 48,
  },
})

export default CardView
