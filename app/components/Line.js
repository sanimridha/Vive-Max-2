import React from 'react'
import { View, StyleSheet } from 'react-native'

const Line = props => {
  return <View style={[styles.line, props.style]} />
}

const styles = StyleSheet.create({
  line: {
    backgroundColor: '#EDEDED',
    height: 1,
  },
})

export default Line
