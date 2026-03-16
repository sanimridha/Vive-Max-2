import React, { useState } from 'react'
import { View, StyleSheet, Text } from 'react-native'
import Slider from '@react-native-community/slider'
import SliderThumb from 'app/assets/images/slider-thumb.png'
import _ from 'lodash'

const IntervalSlider = props => {
  const [sliderIndex, setSliderIndex] = useState(0)

  const onChangeVaule = value => {
    const calculatedValue = _.floor(value / 50)
    setSliderIndex(value)
    props.onChange && props.onChange(calculatedValue)
  }
  const slidingComplete = value => {
    setSliderIndex(value)
    const calculatedValue = _.floor(value / 50)
    props.onSlidingComplete && props.onSlidingComplete(calculatedValue)
  }

  return (
    <View style={props.style}>
      <View style={styles.titleRow}>
        <View>
          <Text style={[styles.label, props.color && { color: props.color }]}>{props.label}</Text>
          <Text style={styles.level}>{_.values(props.data)[_.floor(sliderIndex / 50)]}</Text>
        </View>
        {props.icon && props.icon instanceof Array
          ? props.icon[_.floor(sliderIndex / 50)]
          : props.icon}
      </View>
      <Slider
        thumbImage={SliderThumb}
        style={styles.slider}
        minimumValue={0}
        maximumValue={(Object.keys(props.data).length - 1) * 50}
        step={1}
        minimumTrackTintColor="#832EA1"
        maximumTrackTintColor="#C2C4C7"
        value={sliderIndex}
        onValueChange={onChangeVaule}
        onSlidingComplete={slidingComplete}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  label: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
  },
  level: {
    backgroundColor: '#832EA1',
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 6,
    color: 'white',
    fontSize: 14,
    marginTop: 5,
    overflow: 'hidden',
    fontFamily: 'MaisonNeue-Bold',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  slider: {
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
})

export default IntervalSlider
