import React, { useState, useContext } from 'react'
import { Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native'
import Button from '../../../components/Button'
import RemindLabel from '../../../components/RemindLabel'
import ProgressBar from '../../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../../assets/Styles'
import MultipleChoice from '../../../components/MultipleChoice'
import { Context } from '../../../contexts/Context'
import BottomGradient from '../../../components/BottomGradient'
import { consumeFood } from '../../../constants/Data'
import _ from 'lodash'

const ReportConsumeScreen = props => {
  const context = useContext(Context)
  const [data, setData] = useState({})

  const handleButtonClick = () => {
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        consume_things: Object.keys(data),
      },
    })
    props.navigation.navigate('ReportSetting')
  }

  const onSelectedChanged = selectedData => {
    var cloneSelectedCanabinoids = { ...selectedData }
    if (_.last(_.keys(selectedData)) == 'nothing') {
      cloneSelectedCanabinoids = { nothing: "No, I didn't" }
    } else {
      const newCanabinoid = _.keys(cloneSelectedCanabinoids).reduce((object, key) => {
        if (key !== 'nothing') {
          object[key] = cloneSelectedCanabinoids[key]
        }

        return object
      }, {})
      cloneSelectedCanabinoids = newCanabinoid
    }
    setData(cloneSelectedCanabinoids)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={3 / 6} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>
          Did you consume any of the following in the 6 hours before?
        </Text>
        <Text style={[ReportStyles.subTitle, { marginTop: 8 }]}>(Select all that apply)</Text>
        <MultipleChoice
          data={consumeFood}
          selectedData={data}
          onSelectedChanged={onSelectedChanged}
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'CompanionFoods'} {...props} />
      <Button style={CommonStyles.button} onClick={handleButtonClick} disabled={_.keys(data) == 0}>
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

export default ReportConsumeScreen
