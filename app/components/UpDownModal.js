import React, { useState, useEffect } from 'react'
import { Text, View, StyleSheet, Modal, TouchableOpacity } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import Line from '../components/Line'
import { PreviousIcon, NextIcon } from 'app/assets/Svg'
import { isAndroid } from 'app/constants/Layout'

const UpDownModal = props => {
  const { withNavigation, isFirstInput, isLastInput, isMulti, onPressPrevoius, onPressNext } = props
  const [index, setIndex] = useState(props.defaultIndex)
  const [rightIndex, setRightIndex] = useState(props.defaultRightIndex)

  const pressDone = () => {
    props.onClose && props.onClose(index, rightIndex)
  }

  useEffect(() => {
    setIndex(props.defaultIndex)
    setRightIndex(props.defaultRightIndex)
  }, [props.defaultIndex, props.defaultRightIndex])

  const onValueChange = (_, index) => {
    setIndex(index)
  }

  const onMultiItemClick = itemIndex => () => {
    if (index.indexOf(itemIndex) === -1) {
      setIndex([...index, itemIndex])
    } else {
      setIndex(index.filter(i => i !== itemIndex))
    }
  }

  const onFractionValueChange = (_, index) => {
    setRightIndex(index)
  }

  const onPressPreviousButton = () => {
    if (!isFirstInput) {
      pressDone()
      onPressPrevoius && onPressPrevoius()
    }
  }

  const onPressNextButton = () => {
    if (!isLastInput) {
      pressDone()
      onPressNext && onPressNext()
    }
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
      return <Text style={styles.title}>{props.modalTitle || 'Serving Size'}</Text>
    }
  }

  return (
    <Modal
      style={styles.container}
      visible={props.visible}
      animationType="slide"
      transparent={true}
    >
      <View style={styles.container}>
        <View style={styles.titleRow}>
          {renderToolbarLeftPart()}
          <TouchableOpacity onPress={pressDone}>
            <Text style={styles.done}>Done</Text>
          </TouchableOpacity>
        </View>
        <Line />
        <View style={styles.pickerRow}>
          {!isMulti && (
            <View
              style={{
                backgroundColor: isAndroid ? 'unset' : '#F3F5F9',
                height: 43,
                width: '100%',
                marginTop: 86,
                opacity: 0.5,
              }}
            />
          )}
          {!props.withoutUnit && (
            <View
              style={[
                styles.unitContainer,
                {
                  right: props.rightUnit ? '25%' : isAndroid ? 50 : 0,
                  left: props.rightUnit ? 0 : isAndroid ? '62%' : '70%',
                },
              ]}
            >
              <Text style={[styles.unit, isAndroid && styles.androidUnit]}>{props.unit}</Text>
            </View>
          )}

          {!props.withoutUnit && !!props.rightUnit && (
            <View style={styles.rightUnitContainer}>
              <Text style={[styles.unit, isAndroid && styles.androidUnit]}>{props.rightUnit}</Text>
            </View>
          )}

          {isAndroid ? (
            <View style={[styles.pickerContent, isMulti && { marginLeft: 0, height: 'auto' }]}>
              {isMulti ? (
                <View style={{ width: '100%', marginBottom: 24 }}>
                  {props.list.map((item, itemIndex) => {
                    return (
                      <TouchableOpacity
                        onPress={onMultiItemClick(itemIndex)}
                        key={itemIndex}
                        style={{
                          marginTop: 8,
                          padding: 8,
                          backgroundColor: index.indexOf(itemIndex) === -1 ? 'white' : '#F3F5F9',
                        }}
                      >
                        <Text style={{ fontSize: 20, color: '#5E5F71', textAlign: 'center' }}>
                          {item.toString()}
                        </Text>
                      </TouchableOpacity>
                    )
                  })}
                </View>
              ) : (
                <>
                  <View style={[styles.pickerRoot, props.rightData && { width: '40%' }]}>
                    <Picker
                      onValueChange={onValueChange}
                      selectedValue={props.list[index]}
                      itemStyle={{ fontSize: 24, marginLeft: 0, paddingLeft: 130 }}
                      style={[styles.picker, styles.androidPicker]}
                    >
                      {props.list.map((item, index) => {
                        return (
                          <Picker.Item
                            key={index}
                            color={'#5E5F71'}
                            label={item.toString()}
                            value={item}
                          />
                        )
                      })}
                    </Picker>
                  </View>
                  {props.rightData && (
                    <View style={[styles.pickerRoot, { width: '40%' }]}>
                      <Picker
                        onValueChange={onFractionValueChange}
                        selectedValue={props.rightData[rightIndex]}
                        itemStyle={{ fontSize: 24, marginLeft: 0, paddingLeft: 130 }}
                        style={[styles.picker, styles.androidPicker]}
                      >
                        {props.rightData.map((item, index) => {
                          return (
                            <Picker.Item
                              key={index}
                              color={'#5E5F71'}
                              label={item.toString()}
                              value={item}
                            />
                          )
                        })}
                      </Picker>
                    </View>
                  )}
                </>
              )}
            </View>
          ) : (
            <View style={[styles.pickerContent, isMulti && { marginLeft: 0, height: 'auto' }]}>
              {isMulti ? (
                <View style={{ width: '100%', marginBottom: 24 }}>
                  {props.list.map((item, itemIndex) => {
                    return (
                      <TouchableOpacity
                        onPress={onMultiItemClick(itemIndex)}
                        key={itemIndex}
                        style={{
                          marginTop: 8,
                          padding: 8,
                          backgroundColor: index.indexOf(itemIndex) === -1 ? 'white' : '#F3F5F9',
                        }}
                      >
                        <Text style={{ fontSize: 20, color: '#5E5F71', textAlign: 'center' }}>
                          {item.toString()}
                        </Text>
                      </TouchableOpacity>
                    )
                  })}
                </View>
              ) : (
                <>
                  <Picker
                    onValueChange={onValueChange}
                    selectedValue={props.list[index]}
                    itemStyle={{ fontSize: 24, marginLeft: 0, paddingLeft: 130 }}
                    style={[styles.picker, props.rightData && { width: '40%' }]}
                  >
                    {props.list.map((item, index) => {
                      return (
                        <Picker.Item
                          key={index}
                          color={'#5E5F71'}
                          label={item.toString()}
                          value={item}
                        />
                      )
                    })}
                  </Picker>
                  {props.rightData && (
                    <Picker
                      onValueChange={onFractionValueChange}
                      selectedValue={props.rightData[rightIndex]}
                      itemStyle={{ fontSize: 24, marginLeft: 0, paddingLeft: 130 }}
                      style={[styles.picker, { width: '40%' }]}
                    >
                      {props.rightData.map((item, index) => {
                        return (
                          <Picker.Item
                            key={index}
                            color={'#5E5F71'}
                            label={item.toString()}
                            value={item}
                          />
                        )
                      })}
                    </Picker>
                  )}
                </>
              )}
            </View>
          )}
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
    flexDirection: 'column',
    justifyContent: 'flex-end',
  },
  label: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
  },
  titleRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    height: 56,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  pickerRow: {
    flexDirection: 'row',
    backgroundColor: 'white',
  },
  title: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
  },
  pickerContent: {
    flexDirection: 'row',
    height: 200,
    width: '100%',
    backgroundColor: 'transparent',
    marginLeft: '-100%',
    justifyContent: 'center',
  },
  picker: {
    height: 200,
    width: '100%',
  },
  pickerRoot: {
    borderWidth: 2,
    borderColor: '#5E5F717F',
    borderRadius: 6,
    width: '80%',
    height: 43,
    marginTop: 86,
    marginLeft: 10,
    marginRight: 10,

    justifyContent: 'center',
  },
  androidPicker: {
    height: 43,
  },
  done: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    color: '#832EA1',
  },
  unitContainer: {
    position: 'absolute',
    left: 0,
    right: '70%',
    bottom: 0,
    top: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightUnitContainer: {
    //TODO: if we need to more layout we should rewrite the component
    position: 'absolute',
    right: 0,
    left: '60%',
    bottom: 0,
    top: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  androidUnit: {
    marginTop: 15,
    marginRight: 20,
  },
  unit: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 16,
    color: '#12162D',
    marginTop: 20,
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

export default UpDownModal
