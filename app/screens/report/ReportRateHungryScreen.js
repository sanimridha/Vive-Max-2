import React, { useState, useContext } from 'react'
import { Text, StyleSheet, View, ScrollView, SafeAreaView, Image } from 'react-native'
import Button from '../../components/Button'
import IntervalSlider from '../../components/IntervalSlider'
import RemindLabel from '../../components/RemindLabel'
import ProgressBar from '../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../assets/Styles'
import { HungryLevel_1, HungryLevel_2, HungryLevel_3 } from '../../assets/HungrySvg'
import { Context } from '../../contexts/Context'
import { windowHeight } from '../../constants/Layout'
import HungryIcon from '../../assets/images/hungry-icon.png'
import BottomGradient from '../../components/BottomGradient'
import { hungryLevel } from '../../constants/Data'
import { MixpanelInstance } from '../../../Analytics'

const levelData = [<HungryLevel_1 key={1} />, <HungryLevel_2 key={2} />, <HungryLevel_3 key={3} />]

const ReportRateHungryScreen = props => {
  const context = useContext(Context)
  const [index, setIndex] = useState(0)
  const mixpanel = MixpanelInstance

  const handleButtonClick = () => {
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        stomach_full_level: Object.keys(hungryLevel)[index],
      },
    })
    mixpanel.track('SubmitReport_Hunger', { hunger: Object.keys(hungryLevel)[index] })
    props.navigation.navigate('ReportSideEffect')
  }

  const onChangeSlider = value => {
    setIndex(value)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={11 / 13} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>How full was your stomach?</Text>
        <IntervalSlider
          icon={<Image source={HungryIcon} />}
          style={{ marginTop: 0.036 * windowHeight }}
          label={'Stomach'}
          data={hungryLevel}
          onChange={onChangeSlider}
          onSlidingComplete={onChangeSlider}
        />
        <View style={styles.iconContainer}>{levelData[index]}</View>
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'Hunger'} {...props} />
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
    marginBottom: 40,
  },
  content: {
    flex: 1,
    paddingVertical: 30,
  },
})

export default ReportRateHungryScreen
