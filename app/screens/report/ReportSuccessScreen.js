import React, { useEffect, useState, useContext } from 'react'
import { Text, StyleSheet, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native'
import Button from '../../components/Button'
import * as Progress from 'react-native-progress'
import { windowWidth } from '../../constants/Layout'
import SuccessModal from './SuccessModal'
import BottomGradient from '../../components/BottomGradient'
import {
  goalIcon,
  goalData,
  sideEffectIcon,
  sideEffectData,
  scoreColor,
} from '../../constants/Data'
import { MixpanelInstance } from '../../../Analytics'
import { Context } from '../../contexts/Context'

const mixpanel = MixpanelInstance

const GoalCell = props => {
  const Icon = props.icon

  return (
    <View style={styles.goalContainer}>
      <View style={styles.goalIconContainer}>
        <Icon scale={0.75} fill={'#12162d'} />
      </View>

      <View style={styles.goalLabelContainer}>
        <Text style={styles.goalLabel}>{props.label}</Text>
      </View>
      <View
        style={[
          styles.goalScoreContainer,
          {
            backgroundColor: scoreColor[props.score - 1],
            shadowOffset: { width: 0, height: 10 },
            shadowColor: scoreColor[props.score - 1],
            shadowOpacity: 0.3,
            shadowRadius: 25,
          },
        ]}
      >
        <Text style={styles.goalScore}>{props.score}</Text>
      </View>
    </View>
  )
}

const SideEffectCell = props => {
  const Icon = props.icon

  return (
    <View style={styles.sideEffectContainer}>
      <View>
        <Progress.Circle
          animated={false}
          size={60}
          progress={props.percentage / 100}
          indeterminate={false}
          color={'#8BD852'}
          unfilledColor={'#D8D8D8'}
          borderWidth={0}
        />
        <View
          style={{
            width: 60,
            height: 60,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: -60,
          }}
        >
          <Icon />
        </View>
      </View>
      <Text style={styles.sideEffectLabel}>{props.label}</Text>
      <Text style={styles.sideEffectPercentage}>{props.percentage.toFixed(2)}%</Text>
    </View>
  )
}

const ReportSuccessScreen = props => {
  const context = useContext(Context)
  const [modalVisible, setModalVisible] = useState(false)
  const [reportData, setReportData] = useState({})

  const { route } = props

  useEffect(() => {
    const { reportData } = route.params
    const reportNum = reportData.result && reportData.result.report_num

    setReportData(reportData)
    setModalVisible(
      reportNum == 1 || reportNum == 5 || reportNum == 20 || reportNum == 50 || reportNum == 100,
    )
    mixpanel.track('SubmitReportComplete', {
      ...reportData,
      reportcompleted: reportNum,
      brand: context.report.brand.name,
      product: context.report.product.name,
    })
  }, [])

  const renderScore = () => {
    return (
      <View style={styles.goalRow}>
        {reportData.result.goal_score.map((item, index) => {
          return (
            <GoalCell
              style={styles.goalCell}
              key={index}
              icon={goalIcon(item.goal)}
              label={goalData[item.goal]}
              score={item.score || 0}
            />
          )
        })}
      </View>
    )
  }

  // const renderAverageScore = () => {
  //   const goalCount = reportData.result.goal_score.length
  //   const goalCellWidth = (windowWidth - 60 - 16) / 3

  //   return (
  //     <View
  //       style={[
  //         styles.averageGoalRow,
  //         {
  //           paddingHorizontal:
  //             (windowWidth - goalCount * goalCellWidth - 8 * (goalCount - 1)) / 2 +
  //             (goalCellWidth - 40) / 2,
  //         },
  //       ]}
  //     >
  //       {reportData.result.goal_score.map((item, index) => {
  //         return (
  //           <View key={index} style={styles.goalAverageScoreContainer}>
  //             <Text style={styles.goalAverageScoreLabel}>{item.average.toFixed(1)}</Text>
  //           </View>
  //         )
  //       })}
  //     </View>
  //   )
  // }

  const renderSideEffect = () => {
    if (
      reportData.result &&
      reportData.result.side_effect &&
      reportData.result.side_effect.length > 0
    ) {
      return (
        <View style={{ marginBottom: 40, paddingHorizontal: 11 }}>
          <Text style={styles.percentageSideEffect}>
            The percentage of other users reporting your side effects:
          </Text>
          <View
            style={[
              styles.percentageSideEffectRow,
              reportData.side_effects.length == 1 && { justifyContent: 'space-around' },
            ]}
          >
            {reportData.result.side_effect.map((item, index) => {
              return (
                <SideEffectCell
                  key={index}
                  icon={sideEffectIcon(item.side_effect)}
                  label={sideEffectData[item.side_effect]}
                  percentage={item.percentage}
                />
              )
            })}
          </View>
        </View>
      )
    }
  }

  const handleAnswerMore = () => {
    mixpanel.track('SubmitReportAnswerMore')
    if (doExercise()) {
      props.navigation.navigate('ReportMoreExercise')
    } else {
      props.navigation.navigate('ReportDietQuality')
    }
  }

  const handleGoHome = () => {
    // mixpanel.track('SubmitReportLearningCenter')
    // Promise.all([props.navigation.popToTop({ immediate: true })]).then(() =>
    //   props.navigation.navigate('LearnDiscover'),
    // )
    props.navigation.popToTop()
  }

  const renderScoreContainer = () => {
    if (reportData.result && reportData.result.goal_score) {
      return (
        <View>
          <Text style={styles.label}>Your ratings for {reportData.result.product_name}</Text>
          {renderScore()}
          {/* <Text style={styles.averageScoreTitle}>Average community scores</Text> */}
          {/* {renderAverageScore()} */}
        </View>
      )
    }
  }

  const doExercise = () => {
    return reportData.exercise && reportData.exercise.timepoint != 'no'
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ marginBottom: -30 }}>
        <Text style={styles.title}>Great job! You successfully created your report.</Text>
        {renderScoreContainer()}
        {renderSideEffect()}
      </ScrollView>
      <Button
        style={[styles.button, { marginTop: 20 }]}
        labelStyle={{ fontSize: 11 }}
        displayArrow={false}
        onClick={handleAnswerMore}
      >
        ANSWER {doExercise() ? 5 : 4} MORE QUESTIONS FOR BETTER RESULTS
      </Button>
      <TouchableOpacity style={styles.goLearnContainer} onPress={handleGoHome}>
        <Text style={styles.goLearn}>GO HOME</Text>
      </TouchableOpacity>

      <SuccessModal
        reportNum={reportData.result && reportData.result.report_num}
        rank={reportData.result && reportData.result.rank}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: '#F3F5F9',
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    color: '#12162D',
    lineHeight: 28,
    marginTop: 12,
    textAlign: 'center',
    marginHorizontal: 24,
  },
  label: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    color: '#12162D',
    textAlign: 'center',
    marginTop: 23,
  },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 18,
  },
  button: {
    marginBottom: 10,
    marginHorizontal: 24,
  },
  goalContainer: {
    alignItems: 'center',
    marginHorizontal: 4,
  },
  goalIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#E9EDF3',
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  goalLabelContainer: {
    zIndex: 1,
    backgroundColor: 'white',
    borderRadius: 6,
    width: (windowWidth - 60 - 16) / 3,
    paddingHorizontal: 5,
    height: ((windowWidth - 60 - 16) / 3) * 1.1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -30,
    shadowOpacity: 1,
    shadowColor: 'rgba(90, 113, 139, 0.0450068)',
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 6,
    },
  },
  goalLabel: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#5E5F71',
    textAlign: 'center',
    lineHeight: 20,
  },
  goalScoreContainer: {
    zIndex: 2,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -20,
  },
  goalScore: {
    fontSize: 13,
    fontFamily: 'MaisonNeue-Bold',
    color: 'white',
  },
  averageScoreTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    color: '#5E5F72',
    marginTop: 20,
    textAlign: 'center',
  },
  averageGoalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  goalAverageScoreContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 1,
    shadowColor: 'rgba(90, 113, 139, 0.0450068)',
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 6,
    },
  },
  goalAverageScoreLabel: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 13,
    color: '#5E5F71',
  },
  percentageSideEffectRow: {
    flexDirection: 'row',
    marginTop: 12,
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  percentageSideEffect: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: 'Quicksand-Bold',
    color: '#12162D',
    paddingHorizontal: 44,
    lineHeight: 24,
  },
  sideEffectContainer: {
    borderRadius: 10,
    width: (windowWidth - 54) / 2,
    height: (windowWidth - 54) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    shadowOpacity: 1,
    shadowColor: 'rgba(90, 113, 139, 0.0450068)',
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    marginTop: 12,
    marginHorizontal: 8,
  },
  sideEffectLabel: {
    fontSize: 14,
    fontFamily: 'MaisonNeue-Medium',
    color: '#5E5F71',
    marginTop: 15,
  },
  sideEffectPercentage: {
    fontSize: 18,
    fontFamily: 'MaisonNeue-Bold',
    color: '#12162D',
    marginTop: 8,
  },
  goLearnContainer: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goLearn: {
    fontFamily: 'MaisonNeue-Bold',
    color: '#832EA1',
    fontSize: 14,
    textAlign: 'center',
  },
})

export default ReportSuccessScreen
