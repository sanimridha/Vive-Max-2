import React, { useState, useContext } from 'react'
import { Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native'
import Button from '../../../components/Button'
import RemindLabel from '../../../components/RemindLabel'
import ProgressBar from '../../../components/ProgressBar'
import { windowWidth } from '../../../constants/Layout'
import { ReportStyles, CommonStyles } from '../../../assets/Styles'
import SingleChoice from '../../../components/SingleChoice'
import { Context } from '../../../contexts/Context'
import BottomGradient from '../../../components/BottomGradient'
import { partnerOfUsingCannabis } from '../../../constants/Data'
import { editReportApi } from 'app/services/ReportApi'

const ReportWhomScreen = props => {
  const context = useContext(Context)
  const [data, setData] = useState({})

  const handleButtonClick = async () => {
    try {
      const report = {
        exercise: context.report.exercise,
        quality_of_diet: context.report.quality_of_diet,
        replace: context.report.replace,
        consume_things: context.report.consume_things,
        setting_of_using_cannabis: context.report.setting_of_using_cannabis,
        use_cannabis_with_who: Object.keys(data),
      }
      const response = await editReportApi(report, context.report.id)

      props.navigation.navigate('ReportMoreSuccess', {
        reportId: response.data.id,
        reportNum: response.data.result ? response.data.result.report_num : 1,
      })
    } catch (error) {
      console.log(error)
    }
  }

  const onSelectedChanged = selectedData => {
    setData(selectedData)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={5 / 6} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>Whom were you with?</Text>
        <SingleChoice
          data={partnerOfUsingCannabis}
          style={styles.content}
          onSelectedChanged={onSelectedChanged}
          itemStyle={styles.labelCell}
          labelCenter={true}
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'WhomYouAreWith'} {...props} />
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
  content: {
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 21,
  },
  labelCell: {
    height: 70,
    width: (windowWidth - 61) / 2,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
})

export default ReportWhomScreen
