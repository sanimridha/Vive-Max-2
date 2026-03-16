import React, { useState, useImperativeHandle, useRef, forwardRef, useContext } from 'react'
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native'
import { ArrowDownIcon } from '../assets/Svg'
import SearchModal from './SearchModal'
import UpDownModal from './UpDownModal'
import { Context } from 'app/contexts/Context'
import { cannabinoidsData } from 'app/constants/Data'
import _ from 'lodash'
import DatePickerModal from 'app/components/DatePickerModal'

const DropDownPicker = (props, ref) => {
  const {
    showDefault = false,
    date,
    withNavigation = false,
    isMulti = false,
    onPressPrevoius,
    onPressNext,
    isFirstInput = false,
    isLastInput = false,
  } = props
  const [modalVisible, setModalVisible] = useState(false)
  const [didSelected, setDidSelected] = useState(false)
  const [selectedItem, setSelectedItem] = useState({ id: '', name: 'Select one' })

  const dropDownPicker = useRef()
  const {
    disabled,
    onClose,
    type,
    title,
    category,
    list,
    unit,
    rightUnit,
    modalTitle,
    withoutUnit,
    rightData,
    defaultRightIndex,
    defaultIndex,
    style,
    titleStyle,
    warningVisible,
  } = props
  const {
    util: { locationState },
  } = useContext(Context)

  useImperativeHandle(ref, () => ({
    reset: () => {
      setSelectedItem({ id: '', name: 'Select one' })
    },
    focus: () => {
      onPress()
    },
  }))

  const onPress = () => {
    if (disabled) {
      return
    }
    setModalVisible(true)
  }

  const onCloseSearchModal = item => {
    if (item && item.id && item.id.length > 0) {
      setSelectedItem(item)
      onClose && onClose(item)
    }
    setModalVisible(false)
  }

  const onCloseUpDownModal = (index, rightIndex) => {
    setModalVisible(false)
    setDidSelected(true)
    onClose && onClose(index, rightIndex)
  }

  const onCloseDatePicker = selectedDate => {
    setModalVisible(false)
    setDidSelected(true)
    onClose && onClose(selectedDate)
  }

  const renderModal = () => {
    switch (type) {
      case 'search':
        return (
          <SearchModal
            title={title}
            category={category}
            visible={modalVisible}
            list={list}
            onClose={onCloseSearchModal}
          />
        )
      case 'select':
        return (
          <UpDownModal
            unit={unit}
            rightUnit={rightUnit}
            modalTitle={modalTitle}
            title={title}
            withoutUnit={withoutUnit}
            rightData={rightData}
            defaultRightIndex={defaultRightIndex}
            defaultIndex={defaultIndex}
            visible={modalVisible}
            list={list}
            isMulti={isMulti}
            onClose={onCloseUpDownModal}
            withNavigation={withNavigation}
            onPressPrevoius={onPressPrevoius}
            onPressNext={onPressNext}
            isFirstInput={isFirstInput}
            isLastInput={isLastInput}
          />
        )
      case 'datePicker':
        return (
          <DatePickerModal
            visible={modalVisible}
            modalTitle={modalTitle}
            date={date}
            withNavigation={withNavigation}
            onPressPrevoius={onPressPrevoius}
            onPressNext={onPressNext}
            isFirstInput={isFirstInput}
            isLastInput={isLastInput}
            onClose={onCloseDatePicker}
          />
        )
    }
  }

  const isCannabinoidsType = () => {
    return unit && _.intersection(unit.split('/'), _.keys(cannabinoidsData)).length > 0
  }

  const label = () => {
    switch (type) {
      case 'search':
        return selectedItem.name
      case 'select':
        if (isMulti) {
          if (defaultIndex.length === 0) {
            return modalTitle
          } else if (defaultIndex.length === 1) {
            return list[defaultIndex[0]]
          }

          return `${list[defaultIndex[0]]}, ${defaultIndex.length - 1}+`
        }

        if (!withoutUnit) {
          if (rightData && rightData[defaultRightIndex] != 0) {
            if (rightUnit) {
              return (
                list[defaultIndex] +
                ' ' +
                unit +
                ' ' +
                rightData[defaultRightIndex] +
                ' ' +
                rightUnit
              )
            }

            return (
              list[defaultIndex] +
              ',' +
              rightData[defaultRightIndex] +
              ' ' +
              (unit != 'THC/CBD' ? unit : '')
            )
          }

          return list[defaultIndex] + ' ' + (isCannabinoidsType() ? '' : unit)
        }

        if (list[defaultIndex] && list[defaultIndex] == locationState) {
          return list[defaultIndex] + ' (your location)'
        }

        return list[defaultIndex] || modalTitle

      case 'datePicker': {
        if (!(typeof date === 'object' && date !== null && 'toUTCString' in date)) return

        const utc = date.toUTCString()
        const month = new Date(utc).getMonth() + 1
        const dt = new Date(utc).getDate()
        const year = new Date(utc).getFullYear()

        return ('0' + month).slice(-2) + '/' + ('0' + dt).slice(-2) + '/' + year
      }
    }
  }

  const labelStyle = () => {
    const defaultStyle = props.selectedTextStyle || styles.selectedItem
    if (type === 'select') {
      if (isMulti) {
        if (defaultIndex.length === 0) {
          return styles.selectedItem
        }
      } else {
        if (withoutUnit && !list[defaultIndex]) {
          return styles.selectedItem
        }
      }
    }

    return defaultStyle
  }

  return (
    <View ref={dropDownPicker} style={[style]}>
      {title && <Text style={[styles.title, titleStyle]}>{title}</Text>}
      <View style={{ opacity: disabled ? 0.6 : 1 }}>
        <TouchableOpacity style={[styles.row, warningVisible && styles.warning]} onPress={onPress}>
          <Text style={labelStyle()}>{showDefault && !didSelected ? modalTitle : label()}</Text>
          <ArrowDownIcon />
        </TouchableOpacity>
        {warningVisible && <Text style={styles.warningText}>Amount must exceed 0</Text>}
      </View>
      {renderModal()}
    </View>
  )
}

const styles = StyleSheet.create({
  title: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
  },
  row: {
    flex: 1,
    marginTop: 8,
    backgroundColor: '#FFFFFF',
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
  selectedItem: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#5E5F71',
  },
  warning: {
    borderColor: '#E23030',
    borderWidth: 1,
  },
  warningText: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#E23030',
    marginTop: 8,
  },
})

export default forwardRef(DropDownPicker)
