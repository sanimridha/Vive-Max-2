import React, { useState, useContext } from 'react'
import { Text, StyleSheet, View, ScrollView, SafeAreaView } from 'react-native'
import Button from '../../components/Button'
import IntervalSlider from '../../components/IntervalSlider'
import RemindLabel from '../../components/RemindLabel'
import ProgressBar from '../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../assets/Styles'
import {
  SleepLevel_1,
  SleepLevel_2,
  SleepLevel_3,
  SleepLevel_4,
  SleepLevel_5,
  SleepLevel_6,
  SleepLevel_7,
} from '../../assets/SleepSvg'
import { SleepHoursIcon } from '../../assets/Svg'
import { Context } from '../../contexts/Context'
import { windowHeight } from '../../constants/Layout'
import BottomGradient from '../../components/BottomGradient'
import { hoursOfSleep } from '../../constants/Data'
import { MixpanelInstance } from '../../../Analytics'

const levelData = [
  <SleepLevel_1 key={1} />,
  <SleepLevel_2 key={2} />,
  <SleepLevel_3 key={3} />,
  <SleepLevel_4 key={4} />,
  <SleepLevel_5 key={5} />,
  <SleepLevel_6 key={6} />,
  <SleepLevel_7 key={7} />,
]

const ReportSleepHoursScreen = props => {
  const context = useContext(Context)
  const [index, setIndex] = useState(0)
  const mixpanel = MixpanelInstance

  const handleButtonClick = () => {
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        hours_of_sleep: Object.keys(hoursOfSleep)[index],
      },
    })
    mixpanel.track('SubmitReport_Sleep', {
      sleepduration: Object.keys(hoursOfSleep)[index],
    })
    props.navigation.navigate('ReportHydrationLevel')
  }

  const onChangeSlider = value => {
    setIndex(value)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={9 / 13} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>
          How many hours of sleep did you get the night before this session?
        </Text>
        <IntervalSlider
          icon={<SleepHoursIcon />}
          style={{ marginTop: 0.036 * windowHeight }}
          label={'Duration'}
          data={hoursOfSleep}
          onChange={onChangeSlider}
          onSlidingComplete={onChangeSlider}
        />
        <View style={styles.iconContainer}>{levelData[index]}</View>
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'Sleep'} {...props} />
      <Button style={CommonStyles.button} onClick={handleButtonClick}>
        NEXT
      </Button>
      {/* </BottomGradient> */}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    marginBottom: -30,
  },
  iconContainer: {
    alignSelf: 'center',
    marginTop: 30,
    marginBottom: 40,
  },
})

export default ReportSleepHoursScreen
