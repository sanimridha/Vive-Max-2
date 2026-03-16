import React, { useState } from 'react'
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native'

const Counter = props => {
  const [count, setCount] = useState(props.defaultValue)

  const increase = () => {
    setCount(count + 1)
    props.onValueChange(count + 1)
  }

  const reduce = () => {
    if (count == 0) {
      return
    }
    setCount(count - 1)
    props.onValueChange(count - 1)
  }

  return (
    <View style={[styles.row, props.style]}>
      <TouchableOpacity onPress={reduce}>
        <Text style={styles.action}>-</Text>
      </TouchableOpacity>
      <Text style={styles.count}>{count}</Text>
      <TouchableOpacity onPress={increase}>
        <Text style={styles.action}>+</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 10,
    justifyContent: 'space-between',
    height: 44,
    alignItems: 'center',
    paddingHorizontal: 13,
  },
  action: {
    fontSize: 20,
    color: '#C2C4C7',
  },
  count: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#5E5F71',
  },
})

export default Counter
