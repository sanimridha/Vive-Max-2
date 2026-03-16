import React from 'react'
import { StyleSheet, Text, SafeAreaView } from 'react-native'

const LearnInfoScreen = props => {
  return (
    <SafeAreaView style={styles.baseView}>
      {/* eslint-disable */}
      <Text style={styles.label}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
        laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur
        adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
        ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
        incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
        exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </Text>
      {/* eslint-enable */}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  baseView: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  label: {
    fontSize: 14,
    padding: 24,
    fontFamily: 'MaisonNeue-Book',
    color: '#5E5F72',
    lineHeight: 22,
  },
})

export default LearnInfoScreen
