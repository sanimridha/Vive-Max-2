import React from 'react'
import { StyleSheet, View } from 'react-native'
import SquareCardView from './SquareCardView'
import CircleCardView from './CircleCardView'
import { goalIcon, productIcon, cannabinoidsIcon, goalData } from '../constants/Data'
import _ from 'lodash'

const MultipleCardChoice = props => {
  const { selectedData, type, onSelectedChanged, data, isFromMonitor, allowToggle } = props

  const handleCardClick = type => {
    if (Object.keys(selectedData).length == props.max && !(type in selectedData)) {
      return
    }
    if (isFromMonitor && JSON.stringify(selectedData) == JSON.stringify(goalData)) {
      onSelectedChanged && onSelectedChanged(_.pick(goalData, type))
    } else {
      const cloneSelectedData = { ...selectedData }
      if (type in cloneSelectedData) {
        delete cloneSelectedData[type]
      } else {
        cloneSelectedData[type] = data[type]
      }
      onSelectedChanged && onSelectedChanged(cloneSelectedData)
    }
  }

  const handleCardClickWithToggleEnabled = type => {
    if (isFromMonitor && JSON.stringify(selectedData) == JSON.stringify(goalData)) {
      onSelectedChanged && onSelectedChanged(_.pick(goalData, type))
    } else {
      const cloneSelectedData = { ...selectedData }
      if (type in cloneSelectedData) {
        // deselect
        delete cloneSelectedData[type]
      } else if (Object.keys(selectedData).length < props.max) {
        // add if limit not reached
        cloneSelectedData[type] = data[type]
      } else if (Object.keys(selectedData).length === props.max) {
        // replace first one added
        delete cloneSelectedData[Object.keys(cloneSelectedData)[0]]
        cloneSelectedData[type] = data[type]
      }
      onSelectedChanged && onSelectedChanged(cloneSelectedData)
    }
  }

  const renderContent = () => {
    if (type == 'product') {
      return Object.keys(data).map((item, index) => {
        return (
          <SquareCardView
            key={String(index)}
            type={item}
            icon={productIcon(item)}
            value={props.data[item].name}
            onPress={handleCardClick}
            focused={item in selectedData}
          />
        )
      })
    } else if (type == 'goal') {
      return Object.keys(data).map((item, index) => {
        return (
          <CircleCardView
            key={String(index)}
            type={item}
            icon={goalIcon(item)}
            value={props.data[item]}
            onPress={type => {
              if (allowToggle) {
                handleCardClickWithToggleEnabled(type)
              } else {
                handleCardClick(type)
              }
            }}
            focused={item in selectedData}
          />
        )
      })
    } else if (type == 'cannabinoids') {
      return (
        <>
          {Object.keys(data).map((item, index) => {
            return (
              <SquareCardView
                key={String(index)}
                type={item}
                icon={cannabinoidsIcon(item)}
                value={data[item]}
                onPress={handleCardClick}
                focused={item in selectedData}
              />
            )
          })}
        </>
      )
    }
  }

  return <View style={[styles.content, props.style]}>{renderContent()}</View>
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
})

export default MultipleCardChoice
