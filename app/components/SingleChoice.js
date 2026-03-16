import React, { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import LabelCell from './LabelCell'

const SingleChoice = props => {
  const { defaultValue, data, onSelectedChanged, style, itemStyle, labelCenter, suffix } = props
  const [selectedData, setSelectedData] = useState(defaultValue || {})

  const handleLabelClick = type => {
    let temp = {}
    if (!(type in selectedData)) {
      temp[type] = data[type]
    }
    setSelectedData(temp)
    onSelectedChanged && onSelectedChanged(temp)
  }

  return (
    <View style={[styles.content, style]}>
      {Object.keys(data).map((key, index) => {
        return (
          <LabelCell
            key={index}
            style={itemStyle}
            type={key}
            label={suffix ? data[key] + suffix[index] : data[key]}
            onPress={handleLabelClick}
            focused={selectedData && key in selectedData}
            labelCenter={labelCenter}
          />
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    marginTop: 14,
    marginBottom: 32,
  },
})

export default SingleChoice
