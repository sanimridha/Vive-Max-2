import React, { useState, useContext } from 'react'
import { Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native'
import Button from '../../../components/Button'
import RemindLabel from '../../../components/RemindLabel'
import ProgressBar from '../../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../../assets/Styles'
import MultipleChoice from '../../../components/MultipleChoice'
import { Context } from '../../../contexts/Context'
import BottomGradient from '../../../components/BottomGradient'
import { exerciseType } from '../../../constants/Data'

const ReportMoreExerciseScreen = props => {
  const context = useContext(Context)
  const [data, setData] = useState({})

  const handleButtonClick = () => {
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        exercise: {
          timepoint: context.report.exercise && context.report.exercise.timepoint,
          category: Object.keys(data),
        },
      },
    })
    props.navigation.navigate('ReportDietQuality')
  }

  const onSelectedChanged = dataArray => {
    setData(dataArray)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={1 / 6} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>What type of exercise did you do?</Text>
        <MultipleChoice
          data={exerciseType}
          selectedData={data}
          onSelectedChanged={onSelectedChanged}
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'ExerciseType'} {...props} />
      <Button
        style={CommonStyles.button}
        onClick={handleButtonClick}
        disabled={Object.keys(data).length == 0}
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

export default ReportMoreExerciseScreen
