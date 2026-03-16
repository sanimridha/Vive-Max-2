import React, { useContext, useRef, useEffect, useState } from 'react'
import { Text, StyleSheet, View, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native'
import Button from '../../components/Button'
import RemindLabel from '../../components/RemindLabel'
import IntervalSlider from '../../components/IntervalSlider'
import Line from '../../components/Line'
import ProgressBar from '../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../assets/Styles'
import {
  FaceLevel_1,
  FaceLevel_2,
  FaceLevel_3,
  FaceLevel_4,
  FaceLevel_5,
} from '../../assets/FaceSvg'
import { Context } from '../../contexts/Context'
import BottomGradient from '../../components/BottomGradient'
import { goalData } from '../../constants/Data'
import _ from 'lodash'
import { MixpanelInstance } from '../../../Analytics'
import { setTimeStampOfLastGetProfile, saveUser } from 'app/utils/Storage'
import { getUserProfileApi } from '../../services/UserApi'
import { submitReportApi } from '../../services/ReportApi'

const icon = [
  <FaceLevel_1 key={1} />,
  <FaceLevel_1 key={2} />,
  <FaceLevel_2 key={3} />,
  <FaceLevel_2 key={4} />,
  <FaceLevel_3 key={5} />,
  <FaceLevel_3 key={6} />,
  <FaceLevel_4 key={7} />,
  <FaceLevel_4 key={8} />,
  <FaceLevel_5 key={9} />,
  <FaceLevel_5 key={10} />,
]

const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const ReportHelpAchieveGoalScreen = props => {
  const context = useContext(Context)
  var [goals, setGoals] = useState(context.report.goal)
  const [loading, setLoading] = useState(false)
  const goalScoreRef = useRef({})
  const productType = context.report.product_type
  const mixpanel = MixpanelInstance

  useEffect(() => {
    console.log(JSON.stringify(context))
    const except_1 =
      productType.type == 'intimateProducts' && productType.specific == 'suppositories'
    const except_2 = productType.type == 'topical' && productType.specific == 'patches'
    const except_3 = productType.type == 'edibles' && productType.specific == 'pillsCapsules'
    if (!except_1 && !except_2 && !except_3) {
      const newGoals = _.uniqWith([...goals, 'aroma'], _.isEqual)
      setGoals(newGoals)
    }
  }, [])

  const sendReport = async score => {
    const user = context.user
    const report = context.report

    const data = {
      goal: { items: report.goal },
      product_type: report.product_type,
      brand: report.brand.id,
      product: report.product.id,
      serving_size: report.serving_size,
      device: report.device,
      goal_score: score,
    }

    if (user && user.id) {
      const response = await submitReportApi(data)

      context.dispatch({
        type: 'SET_DATA',
        payload: {
          id: response.data.id,
        },
      })

      await getUserProfileApi()
        .then(response => {
          if (response.data) {
            saveUser(response.data)
            context.dispatch({
              type: 'SET_PROFILE',
              payload: response.data,
            })
            setTimeStampOfLastGetProfile()
          }
        })
        .catch(err => {
          console.log(err)
        })
      setLoading(false)
      props.navigation.navigate('ReportInitialSubmit')
    } else {
      context.dispatch({
        type: 'SET_GOING_SCENE',
        payload: {
          data: 'ReportInitialSubmit',
          params: data,
        },
      })
      setLoading(false)
      props.navigation.navigate('Onboard', { fromScreen: 'ReportHelpAchieveGoal' })
    }
  }

  const handleButtonClick = () => {
    setLoading(true)

    let score = {}
    goals.forEach(item => {
      score[item] = goalScoreRef.current[item] || 1
    })
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        goal_score: score,
      },
    })
    mixpanel.track('SubmitReport_GoalResult', { goal_score: score })
    sendReport(score)
  }

  const onChangeSlider = (key, index) => {
    const goalScore = goalScoreRef.current
    goals.forEach(goalKey => {
      if (goalKey == key) {
        goalScore[key] = data[index]
      }
    })
    goalScoreRef.current = goalScore
  }

  const renderGoalView = () => {
    if (goals) {
      return goals.map((key, index) => {
        return (
          <View key={index} style={index == goals.length - 1 && { marginBottom: 40 }}>
            <IntervalSlider
              icon={icon}
              label={key == 'aroma' ? 'How was the flavor/aroma?' : goalData[key]}
              data={data}
              onChange={index => onChangeSlider(key, index)}
              onSlidingComplete={index => onChangeSlider(key, index)}
            />
            <Line style={styles.line} />
          </View>
        )
      })
    }
  }

  const renderIndicator = () => {
    if (loading) {
      return (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator size="large" color="#000000" />
        </View>
      )
    }

    return <View />
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={5 / 13} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>
          How well did the product help you achieve your goals?
        </Text>
        <View style={styles.goalContainer}>{renderGoalView()}</View>
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'GoalResult'} {...props} />
      <Button disabled={loading} style={CommonStyles.button} onClick={handleButtonClick}>
        {loading ? 'Loading...' : 'SUBMIT'}
      </Button>
      {/* </BottomGradient> */}
      {renderIndicator()}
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
  goalContainer: {
    marginTop: 18,
  },
  line: {
    marginBottom: 16,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
})

export default ReportHelpAchieveGoalScreen
