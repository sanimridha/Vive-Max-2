import React from 'react'
import { StyleSheet, View, PanResponder } from 'react-native'
import _ from 'lodash'

const TransparentMask = props => {
  const { onPress } = props
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onStartShouldSetPanResponderCapture: () => true,
    onMoveShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponderCapture: () => true,
    onPanResponderGrant: () => {
      onPress && onPress()
    },
  })

  const panHandlers = _.get(panResponder, 'panHandlers', {})

  return <View style={styles.mask} {...panHandlers} />
}

const styles = StyleSheet.create({
  mask: {
    flex: 1,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
})

export default TransparentMask
