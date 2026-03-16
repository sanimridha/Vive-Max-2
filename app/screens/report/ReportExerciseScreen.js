import React, { useState, useContext } from 'react'
import { Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native'
import Button from '../../components/Button'
import RemindLabel from '../../components/RemindLabel'
import ProgressBar from '../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../assets/Styles'
import SingleChoice from '../../components/SingleChoice'
import { Context } from '../../contexts/Context'
import BottomGradient from '../../components/BottomGradient'
import { exerciseTimepoint } from '../../constants/Data'
import { MixpanelInstance } from '../../../Analytics'

const mixpanel = MixpanelInstance

const ReportExerciseScreen = props => {
  const context = useContext(Context)
  const [exercise, setExercise] = useState()

  const handleButtonClick = () => {
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        exercise: {
          timepoint: Object.keys(exercise)[0],
        },
      },
    })

    mixpanel.track('SubmitReport_Exercise', { exercise: Object.values(exercise)[0] })
    props.navigation.navigate('ReportSleepHours')
  }

  const onSelectedChanged = selectedData => {
    setExercise(selectedData)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={8 / 13} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>On the day of this session, did you exercise?</Text>
        <SingleChoice data={exerciseTimepoint} onSelectedChanged={onSelectedChanged} />
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'ExerciseOrNot'} {...props} />
      <Button
        style={CommonStyles.button}
        onClick={handleButtonClick}
        disabled={exercise == undefined}
      >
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
})

export default ReportExerciseScreen
