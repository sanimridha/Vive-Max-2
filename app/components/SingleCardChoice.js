import React from 'react'
import { StyleSheet, View } from 'react-native'
import SquareCardView from './SquareCardView'
import { productIcon, deviceIcon } from '../constants/Data'

const SingleCardChoice = props => {
  const { selectedData, onSelectedChanged, data } = props

  const handleCardClick = type => {
    let newData = {}
    if (!(type in selectedData)) {
      newData[type] = data[type]
    }
    onSelectedChanged && onSelectedChanged(newData)
  }

  const renderContent = () => {
    if (selectedData && Object.keys(selectedData).length > 0 && props.single) {
      const key = Object.keys(selectedData)[0]

      return (
        <SquareCardView
          type={key}
          icon={productIcon(key)}
          value={selectedData[key].name}
          onPress={handleCardClick}
          focused={true}
        />
      )
    } else {
      if (props.type == 'product') {
        return Object.keys(data).map((key, index) => {
          return (
            <SquareCardView
              key={String(index)}
              type={key}
              icon={productIcon(key)}
              value={data[key].name}
              onPress={handleCardClick}
              focused={selectedData && key in selectedData}
            />
          )
        })
      } else if (props.type == 'device') {
        return Object.keys(data).map((key, index) => {
          return (
            <SquareCardView
              key={String(index)}
              type={key}
              icon={deviceIcon(key)}
              value={data[key]}
              onPress={handleCardClick}
              focused={selectedData && key in selectedData}
            />
          )
        })
      }
    }
  }

  return <View style={[styles.content, props.style]}>{renderContent()}</View>
}

const styles = StyleSheet.create({
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
})

export default SingleCardChoice
