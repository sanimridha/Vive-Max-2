import React from 'react'
import { StyleSheet, View } from 'react-native'
import LabelCell from './LabelCell'
import { windowWidth } from '../constants/Layout'

const MultipleChoice = props => {
  const { selectedData, onSelectedChanged, data, disableOthersKey } = props

  const handleLabelClick = type => {
    let cloneSelectedData = { ...selectedData }
    if (type in cloneSelectedData) {
      delete cloneSelectedData[type]
    } else {
      if (disableOthersKey && type === disableOthersKey) {
        cloneSelectedData = {}
      }
      cloneSelectedData[type] = data[type]
    }
    onSelectedChanged && onSelectedChanged(cloneSelectedData)
  }

  return (
    <View style={styles.content}>
      {Object.keys(data).map((key, index) => {
        return (
          <LabelCell
            key={index}
            type={key}
            label={data[key]}
            style={styles.labelCell}
            onPress={handleLabelClick}
            focused={key in selectedData}
            labelCenter={true}
            disabled={
              selectedData &&
              disableOthersKey &&
              selectedData[disableOthersKey] &&
              key !== disableOthersKey
            }
          />
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 21,
    marginBottom: 40,
  },
  labelCell: {
    height: 54,
    width: (windowWidth - 61) / 2,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
})

export default MultipleChoice
