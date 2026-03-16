import React, { useState, useContext, useEffect } from 'react'
import { Text, StyleSheet, View, ScrollView, Animated, Easing } from 'react-native'
import Button from '../../components/Button'
import IntervalSlider from '../../components/IntervalSlider'
import RemindLabel from '../../components/RemindLabel'
import ProgressBar from '../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../assets/Styles'
import { Context } from '../../contexts/Context'
import { windowHeight, isAbovePhoneX } from '../../constants/Layout'
import LottieView from 'lottie-react-native'
import TimeOfTheDayAnim from '../../assets/lottie/timeoftheday.json'
import { timeData } from '../../constants/Data'
import { MixpanelInstance } from '../../../Analytics'

const lottieProgress = [0, 0.25, 0.45, 0.55, 0.8, 1]

const ReportTimeSessionScreen = props => {
  const context = useContext(Context)
  const [index, setIndex] = useState(0)
  const [progress] = useState(new Animated.Value(0))
  const mixpanel = MixpanelInstance

  useEffect(() => {
    Animated.timing(progress, {
      toValue: lottieProgress[index],
      duration: 500,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start()
  }, [index])

  const handleButtonClick = () => {
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        time_of_day: Object.keys(timeData)[index],
      },
    })
    mixpanel.track('SubmitReport_TimeOfDay', {
      timeofday: Object.keys(timeData)[index],
    })
    props.navigation.navigate('ReportLastUseCanabis')
  }

  const onChangeSlider = value => {
    setIndex(value)
  }

  return (
    <View style={styles.container}>
      <LottieView
        resizeMode="cover"
        source={TimeOfTheDayAnim}
        autoPlay={false}
        loop={false}
        progress={progress}
      />
      <ProgressBar progress={6 / 13} />
      <View style={styles.bg}>
        <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
          <Text style={[ReportStyles.title, { color: 'white' }]}>
            What time of day was this session?
          </Text>
          <View style={styles.content}>
            <IntervalSlider
              color={'white'}
              style={{ marginTop: 0.05 * windowHeight }}
              label={'Time'}
              data={timeData}
              onChange={onChangeSlider}
              onSlidingComplete={onChangeSlider}
            />
          </View>
        </ScrollView>
        <RemindLabel title={'TimeOfDay'} {...props} color={index > 3 ? 'white' : '#832EA1'} />
        <Button
          style={[CommonStyles.button, { marginBottom: isAbovePhoneX ? 54 : 20 }]}
          onClick={handleButtonClick}
        >
          NEXT
        </Button>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  bg: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'transparent',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
})

export default ReportTimeSessionScreen
