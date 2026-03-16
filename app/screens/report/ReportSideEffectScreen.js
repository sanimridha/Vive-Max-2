import React, { useState, useContext } from 'react'
import { Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native'
import Button from '../../components/Button'
import RemindLabel from '../../components/RemindLabel'
import ProgressBar from '../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../assets/Styles'
import MultipleChoice from '../../components/MultipleChoice'
import { Context } from '../../contexts/Context'
import BottomGradient from '../../components/BottomGradient'
import { sideEffectData } from '../../constants/Data'
import { MixpanelInstance } from '../../../Analytics'
import { setTimeStampOfLastGetProfile, saveUser } from 'app/utils/Storage'
import { getUserProfileApi } from '../../services/UserApi'
import { editReportApi } from '../../services/ReportApi'

const ReportSideEffectScreen = props => {
  const { dispatch, user, report } = useContext(Context)
  const [sideEffect, setSideEffect] = useState({})
  const mixpanel = MixpanelInstance

  const handleButtonClick = async () => {
    try {
      const data = {
        goal: { items: report.goal },
        product_type: report.product_type,
        brand: report.brand.id,
        product: report.product.id,
        serving_size: report.serving_size,
        device: report.device,
        goal_score: report.goal_score,
        time_of_day: report.time_of_day,
        last_time_use_cannabis: report.last_time_use_cannabis,
        exercise: report.exercise,
        hours_of_sleep: report.hours_of_sleep,
        level_of_hydration: report.level_of_hydration,
        stomach_full_level: report.stomach_full_level,
        side_effects: Object.keys(sideEffect),
      }

      mixpanel.track('SubmitReport_SideEffects', {
        side_effects: Object.keys(sideEffect),
      })

      if (user.id) {
        const response = await editReportApi(data, report.id)

        dispatch({
          type: 'SET_DATA',
          payload: {
            id: response.data.id,
          },
        })

        await getUserProfileApi()
          .then(response => {
            if (response.data) {
              saveUser(response.data)
              dispatch({
                type: 'SET_PROFILE',
                payload: response.data,
              })
              setTimeStampOfLastGetProfile()
            }
          })
          .catch(err => {
            console.log(err)
          })
        props.navigation.navigate('ReportSuccess', {
          reportData: response.data,
        })
      } else {
        props.navigation.navigate('Onboarding', { fromScreen: 'reportSideEffect' })
        dispatch({
          type: 'SET_GOING_SCENE',
          payload: {
            data: 'ReportSuccess',
            params: data,
          },
        })
      }
    } catch (error) {
      console.log(error)
    }
  }

  const onSelectedChanged = selectedData => {
    setSideEffect(selectedData)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={12 / 13} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>Did you experience any side effects?</Text>
        <MultipleChoice
          data={sideEffectData}
          selectedData={sideEffect}
          onSelectedChanged={onSelectedChanged}
          disableOthersKey={'no'}
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'SideEffects'} {...props} />
      <Button style={CommonStyles.button} onClick={handleButtonClick} disabled={false}>
        SUBMIT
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

export default ReportSideEffectScreen
