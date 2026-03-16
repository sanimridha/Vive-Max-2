import React, { useContext, useState } from 'react'
import { Text, StyleSheet, View, Image, ScrollView, SafeAreaView } from 'react-native'
import Button from '../../components/Button'
import IntervalSlider from '../../components/IntervalSlider'
import RemindLabel from '../../components/RemindLabel'
import ProgressBar from '../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../assets/Styles'
import { Context } from '../../contexts/Context'
import HydrationLevel1 from '../../assets/images/hydration-level1.png'
import HydrationLevel2 from '../../assets/images/hydration-level2.png'
import HydrationLevel3 from '../../assets/images/hydration-level3.png'
import HydrationLevel4 from '../../assets/images/hydration-level4.png'
import { windowHeight } from '../../constants/Layout'
import { HydrationLevelIcon } from '../../assets/Svg'
import BottomGradient from '../../components/BottomGradient'
import { levelOfHydration } from '../../constants/Data'
import { MixpanelInstance } from '../../../Analytics'

const mixpanel = MixpanelInstance
const levelData = [HydrationLevel1, HydrationLevel2, HydrationLevel3, HydrationLevel4]

const ReportHydrationLevelScreen = props => {
  const context = useContext(Context)
  const [index, setIndex] = useState(0)

  const handleButtonClick = () => {
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        level_of_hydration: Object.keys(levelOfHydration)[index],
      },
    })
    mixpanel.track('SubmitReport_Hydration', {
      sleepdhydrationlevel: Object.keys(levelOfHydration)[index],
    })
    props.navigation.navigate('ReportRateHungry')
  }

  const onChangeSlider = value => {
    setIndex(value)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={10 / 13} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>
          How would you rate your level of hydration at the time of this session?
        </Text>
        <IntervalSlider
          icon={<HydrationLevelIcon />}
          style={{ marginTop: 0.036 * windowHeight }}
          label={'Hydration Level'}
          data={levelOfHydration}
          onChange={onChangeSlider}
          onSlidingComplete={onChangeSlider}
        />
        <View style={styles.iconContainer}>
          <Image style={styles.icon} source={levelData[index]} />
        </View>
      </ScrollView>

      {/* <BottomGradient> */}
      <RemindLabel title={'Hydration'} {...props} />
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
  content: {
    flex: 1,
    paddingVertical: 30,
  },
  iconContainer: {
    alignSelf: 'center',
    marginTop: 30,
    marginBottom: 40,
  },
  icon: {
    width: 123,
    height: 150,
  },
})

export default ReportHydrationLevelScreen
