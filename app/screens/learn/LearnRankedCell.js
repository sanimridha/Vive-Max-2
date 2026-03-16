import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import { RightIndicator } from '../../../app/assets/Svg'
import * as Progress from 'react-native-progress'
import { windowWidth } from 'app/constants/Layout'
import { scoreColor } from 'app/constants/Data'
import { SvgXml } from 'react-native-svg'
import {
  DeviceUsed,
  small_CompanionFoods,
  small_DeviceUsed,
  small_ExerciseType,
  small_HydrationLevel,
  small_QualityofDiet,
  small_SleepNightBefore,
  small_StomachStatus,
  small_TimeBetweenSessions,
  small_timeofDay,
  small_WhoAreYouWith,
} from '../../assets/svgs/goals/factors'

const LearnRankedCell = props => {
  const { index, total, onPress, itemKey } = props
  const colorIndex = index > 9 ? 0 : 9 - index

  const impactIcon = value => {
    switch (value) {
      case 'quality_of_diet':
        return small_QualityofDiet

      case 'last_time_use_cannabis':
        return small_TimeBetweenSessions

      case 'consume_things':
        return small_CompanionFoods

      case 'hours_of_sleep':
        return small_SleepNightBefore

      case 'setting_of_using_cannabis':
        return small_timeofDay //<----------------- we have to change this icon

      case 'exercise.category':
        return small_ExerciseType

      case 'level_of_hydration':
        return small_HydrationLevel

      case 'time_of_day':
        return small_timeofDay

      case 'use_cannabis_with_who':
        return small_WhoAreYouWith

      case 'stomach_full_level':
        return small_StomachStatus

      case 'device':
        return small_DeviceUsed

      case 'exercise.timepoint':
        return small_ExerciseType //<----------------- we have to change this icon

      default:
        return small_DeviceUsed
    }
  }

  return (
    <TouchableOpacity testID={`learn-ranked-cell ${index}`} onPress={() => onPress && onPress()}>
      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.serialNumber}>{index + 1}</Text>
          <View style={{ alignItems: 'center', flexDirection: 'row' }}>
            <SvgXml xml={impactIcon(itemKey)} style={{ marginRight: 8 }} />
            {/* <SvgXml xml={small_CompanionFoods} style={{ marginRight: 8 }} /> */}

            <Text style={styles.name}>{props.name}</Text>
          </View>
          <RightIndicator />
        </View>
        <View style={styles.topPSF}>
          <Text
            style={[styles.topPSFName, { width: '85%' }]}
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            {props?.top_performing_sub_factor?.name}
          </Text>
          <Text style={styles.topPSFName} testID={`learn-ranked-cell ${index} value`}>
            {props?.top_performing_sub_factor?.name == 'No Answer'
              ? ''
              : props?.top_performing_sub_factor?.score
              ? Math.round((props?.top_performing_sub_factor?.score + Number.EPSILON) * 10) / 10
              : ''}
          </Text>
        </View>
        <Progress.Bar
          progress={
            props?.top_performing_sub_factor?.name == 'No Answer'
              ? 0
              : props?.top_performing_sub_factor?.score
              ? Math.round((props?.top_performing_sub_factor?.score + Number.EPSILON) * 10) / 100
              : 0
          }
          width={windowWidth - 45 * 2}
          height={3}
          // color={scoreColor[Math.ceil(colorIndex)]}
          color={'#64D852'}
          unfilledColor={'#E9EDF3'}
          borderWidth={0}
          borderRadius={0}
          style={{ alignSelf: 'center', marginBottom: 12 }}
        />
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    flexDirection: 'column',
    borderRadius: 8,
    backgroundColor: 'white',
    marginBottom: 16,
    // height: 80
  },
  name: {
    fontSize: 15,
    fontFamily: 'MaisonNeue-Book',
    color: '#6D7585',
    lineHeight: 20,
  },
  serialNumber: {
    fontSize: 18,
    fontFamily: 'Quicksand-Regular',
    lineHeight: 20,
    color: '#6D7585',
  },
  topPSF: {
    paddingBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 29,
  },

  topPSFName: {
    fontSize: 15,
    fontFamily: 'Quicksand-bold',
    lineHeight: 20,
    color: '#12162D',
  },
  textContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 15,
  },
})

export default LearnRankedCell
