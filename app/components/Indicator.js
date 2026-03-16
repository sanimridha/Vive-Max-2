import React from 'react'
import { StyleSheet, View, ActivityIndicator } from 'react-native'

const Indicator = props => {
  const { style } = props

  return (
    <View style={[styles.indicator, style]}>
      <ActivityIndicator size="large" color="#000000" />
    </View>
  )
}

const styles = StyleSheet.create({
  indicator: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
})

export default Indicator
