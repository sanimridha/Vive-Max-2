import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'

const LabelCell = props => {
  return (
    <TouchableOpacity
      disabled={props.disabled}
      style={[styles.container, props.style, props.focused && styles.focusedContainer]}
      onPress={() => props.onPress && props.onPress(props.type)}
    >
      <Text
        style={[
          styles.label,
          props.labelCenter && { textAlign: 'center' },
          props.focused && styles.focusedLabel,
          props.disabled && styles.disabledLabel,
        ]}
      >
        {props.label}
      </Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    height: 44,
    borderRadius: 5,
    justifyContent: 'center',
    paddingHorizontal: 18,
    marginVertical: 7,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  focusedContainer: {
    borderWidth: 2,
    borderColor: '#832EA1',
    backgroundColor: 'rgba(131, 46, 161, 0.1)',
  },
  label: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 14,
    color: '#5E5F71',
    fontWeight: '500',
    lineHeight: 20,
  },
  focusedLabel: {
    color: '#832EA1',
  },
  disabledLabel: {
    opacity: 0.4,
  },
})

export default LabelCell
