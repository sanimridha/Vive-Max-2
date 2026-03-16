import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import { TriangleIcon } from 'app/assets/Svg'

const SortByGoalGuide = props => {
  const { top, onPress } = props

  return (
    <View style={styles.baseView}>
      <View style={[styles.prompt, { marginTop: top }]}>
        <TriangleIcon />
        <View style={styles.content}>
          <Text style={styles.title}>Sort by</Text>
          <Text style={styles.subTitle}>Tap on a goal to sort by its best results.</Text>
          <TouchableOpacity onPress={() => onPress && onPress()}>
            <Text style={styles.gotIt}>GOT IT</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  baseView: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
  },
  prompt: {
    backgroundColor: 'transparent',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    lineHeight: 21,
    color: '#12162D',
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    lineHeight: 12,
    color: '#5E5F72',
    marginTop: 8,
    marginBottom: 14,
  },
  gotIt: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 14,
    lineHeight: 14,
    color: '#832EA1',
  },
  content: {
    flexDirection: 'column',
    padding: 14,
    borderRadius: 10,
    backgroundColor: 'white',
    alignItems: 'flex-start',
    marginTop: -2,
  },
})

export default SortByGoalGuide
