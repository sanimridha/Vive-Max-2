import React, { useState, useContext } from 'react'
import { Text, StyleSheet, View, ScrollView, SafeAreaView } from 'react-native'
import Button from '../../../components/Button'
import IntervalSlider from '../../../components/IntervalSlider'
import RemindLabel from '../../../components/RemindLabel'
import ProgressBar from '../../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../../assets/Styles'
import {
  DietQualityLevel_1,
  DietQualityLevel_2,
  DietQualityLevel_3,
  DietQualityLevel_4,
} from '../../../assets/DietQualitySvg'
import { Context } from '../../../contexts/Context'
import BottomGradient from '../../../components/BottomGradient'
import { qualityOfDiet } from '../../../constants/Data'

const levelData = [
  <DietQualityLevel_1 key={1} />,
  <DietQualityLevel_2 key={2} />,
  <DietQualityLevel_3 key={3} />,
  <DietQualityLevel_4 key={4} />,
]

const ReportDietQualityScreen = props => {
  const context = useContext(Context)
  const [index, setIndex] = useState(0)

  const handleButtonClick = () => {
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        quality_of_diet: Object.keys(qualityOfDiet)[index],
      },
    })
    props.navigation.navigate('ReportConsume')
  }

  const onChangeSlider = value => {
    setIndex(value)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={2 / 6} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>
          How would you rate the quality of your diet on that day?
        </Text>
        <IntervalSlider
          style={{ marginTop: 24 }}
          label={'Quality of Your Diet'}
          data={qualityOfDiet}
          onChange={onChangeSlider}
          onSlidingComplete={onChangeSlider}
        />
        <View style={styles.iconContainer}>{levelData[index]}</View>
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'QualityOfDiet'} {...props} />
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
    marginTop: 70,
    marginBottom: 40,
  },
  content: {
    flex: 1,
    paddingVertical: 30,
  },
})

export default ReportDietQualityScreen
