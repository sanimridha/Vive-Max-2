import React, { useState } from 'react'
import { StyleSheet, View, Modal, TouchableOpacity, Text } from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker'
import Line from 'app/components/Line'
import { PreviousIcon, NextIcon } from 'app/assets/Svg'
import { isAndroid } from 'app/constants/Layout'
import _ from 'lodash'

const DatePickerModal = props => {
  const {
    visible,
    modalTitle,
    date,
    onClose,
    isFirstInput,
    isLastInput,
    onPressPrevoius,
    onPressNext,
    withNavigation,
  } = props
  const [selectedDate, setSelectedDate] = useState(date)
  const onChange = (event, eventDate) => {
    if (isAndroid) {
      if (eventDate) {
        let finalDate = _.min([eventDate, new Date()])
        onClose && onClose(finalDate)
        setTimeout(() => {
          setSelectedDate(eventDate)
        }, 100)
      } else {
        onClose && onClose(selectedDate)
      }
    } else {
      setSelectedDate(eventDate)
    }
  }

  const pressDone = () => {
    let finalDate = _.min([selectedDate, new Date()])
    setSelectedDate(finalDate)
    onClose && onClose(finalDate)
  }

  const onPressPreviousButton = () => {
    pressDone()
    onPressPrevoius && onPressPrevoius()
  }

  const onPressNextButton = () => {
    pressDone()
    onPressNext && onPressNext()
  }

  const renderToolbarLeftPart = () => {
    if (withNavigation) {
      return (
        <View style={styles.navigation}>
          <TouchableOpacity style={styles.navigationButton} onPress={onPressPreviousButton}>
            <PreviousIcon tintColor={isFirstInput ? '#C4C4C4' : '#832EA1'} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navigationButton} onPress={onPressNextButton}>
            <NextIcon tintColor={isLastInput ? '#C4C4C4' : '#832EA1'} />
          </TouchableOpacity>
        </View>
      )
    } else {
      return <Text style={styles.title}>{modalTitle || ''}</Text>
    }
  }

  if (isAndroid) {
    return visible ? (
      <DateTimePicker
        value={selectedDate}
        mode={'date'}
        is24Hour
        onChange={onChange}
        style={styles.datePicker}
        textColor={'#5E5F71'}
        display={'spinner'}
      />
    ) : null
  }

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.container}>
        <View style={styles.toolbar}>
          {renderToolbarLeftPart()}
          <TouchableOpacity onPress={pressDone}>
            <Text style={styles.done}>Done</Text>
          </TouchableOpacity>
        </View>
        <Line />
        <DateTimePicker
          value={selectedDate}
          mode={'date'}
          is24Hour
          onChange={onChange}
          style={styles.datePicker}
          textColor={'#5E5F71'}
          display={'spinner'}
        />
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-end',
  },
  toolbar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    height: 56,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  done: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    color: '#832EA1',
  },
  title: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
  },
  datePicker: {
    backgroundColor: 'white',
    height: 216,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginLeft: -10,
  },
  navigationButton: {
    height: 30,
    width: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
})

export default DatePickerModal
