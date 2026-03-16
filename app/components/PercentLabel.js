import React from 'react'
import { View, StyleSheet, Text } from 'react-native'

const PercentLabel = props => {
  return (
    <View style={[styles.container, props.style]}>
      <Text style={styles.title}>{props.title}</Text>

      <View style={styles.row}>
        <Text style={styles.label}>{props.label}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {},
  title: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
  },
  row: {
    flex: 1,
    marginTop: 8,
    backgroundColor: '#FFFFFF7F',
    borderRadius: 6,
    height: 44,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    shadowOpacity: 1,
    shadowColor: 'rgba(174, 192, 214, 0.0851)',
    shadowRadius: 19,
    shadowOffset: {
      width: 0,
      height: 12,
    },
  },
  label: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#5E5F71',
  },
})

export default PercentLabel
