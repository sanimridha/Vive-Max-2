import React, { useState, useImperativeHandle, useRef, forwardRef } from 'react'
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native'
import { SortIcon } from '../assets/Svg'

const SortPicker = (props, ref) => {
  const { options, value } = props

  const [index, setIndex] = useState(value || 0)
  const [visible, setVisible] = useState(false)
  const [widgetWidth, setWidgetWidth] = useState(0)

  const sortPicker = useRef()

  useImperativeHandle(ref, () => ({
    reset: () => {
      setVisible(false)
    },
  }))

  const onPress = () => {
    setVisible(!visible)
    props.showMask && props.showMask(!visible)
  }

  const onPressOption = index => {
    setVisible(false)
    setIndex(index)
    props.onSortChanged && props.onSortChanged(index)
    props.showMask && props.showMask(!visible)
  }

  return (
    <View
      ref={sortPicker}
      style={[styles.container, props.style]}
      onLayout={e => setWidgetWidth(e.nativeEvent.layout.width)}
    >
      <TouchableOpacity style={styles.titleContainer} onPress={onPress}>
        <Text style={styles.title}>
          {props.prefix || 'Sort'}: {options[index]}
        </Text>
        <SortIcon />
      </TouchableOpacity>
      {visible && (
        <View
          style={{
            position: 'absolute',
            top: 30,
            borderWidth: 1,
            width: widgetWidth,
            marginTop: 5,
            borderColor: '#00000019',
            backgroundColor: '#FFFFFF',
            borderRadius: 5,
          }}
        >
          {options.map((item, index) => {
            return (
              <TouchableOpacity key={index} onPress={() => onPressOption(index)}>
                <Text style={styles.optionCell}>{item}</Text>
              </TouchableOpacity>
            )
          })}
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#00000019',
    borderRadius: 5,
    paddingHorizontal: 8,
  },
  titleContainer: {
    height: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 12,
    color: '#5E5F71',
    marginRight: 20,
  },
  picker: {
    position: 'absolute',
    height: 100,
    width: 100,
    backgroundColor: 'red',
  },
  optionCell: {
    fontSize: 12,
    color: '#5E5F71',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
})

export default forwardRef(SortPicker)
