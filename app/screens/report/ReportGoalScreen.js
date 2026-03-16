import React, { useState, useContext } from 'react'
import { ScrollView, StyleSheet, Text, SafeAreaView, TouchableOpacity } from 'react-native'
import Button from '../../components/Button'
import RemindLabel from '../../components/RemindLabel'
import ProgressBar from '../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../assets/Styles'
import MultipleCardChoice from '../../components/MultipleCardChoice'
import { goalData } from '../../constants/Data'
import { Context } from '../../contexts/Context'
import BottomGradient from '../../components/BottomGradient'
import { MixpanelInstance } from '../../../Analytics'
import { WarningIcon } from 'app/assets/Svg'
import { NavigationContext } from '@react-navigation/native'

const ReportGoalScreen = props => {
  const context = useContext(Context)
  const [data, setData] = useState({})
  const navigation = useContext(NavigationContext)
  const mixpanel = MixpanelInstance

  const handleButtonClick = () => {
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        goal: Object.keys(data),
      },
    })
    mixpanel.track('SubmitReport_Goals', { goals: Object.keys(data) })
    switch (context.report.fromScreen) {
      case 'home':
      case 'discover':
      case 'monitor':
        props.navigation.navigate('ReportSearchProduct')
        break
      case 'detail':
        props.navigation.navigate('ReportBrand')
        break
      default:
        props.navigation.navigate('ReportBrand')
        break
    }
  }

  const onSelectedChanged = data => {
    setData(data)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={1 / 13} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>
          What were your goals for this session?
          <TouchableOpacity
            style={styles.infoIcon}
            onPress={() => {
              navigation.navigate('CommonInfoDetail', { title: 'Goals' })
            }}
          >
            <WarningIcon scale={0.875} />
          </TouchableOpacity>
        </Text>
        <Text style={ReportStyles.subTitle}>(Select up to 3)</Text>
        <MultipleCardChoice
          selectedData={data}
          type={'goal'}
          data={goalData}
          onSelectedChanged={onSelectedChanged}
          max={3}
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'Goals'} {...props} />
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
  bottom: {
    backgroundColor: 'linear-gradient(180deg, rgba(242, 244, 248, 0) 0%, #F3F5F9 15.62%)',
  },
  infoIcon: {
    justifyContent: 'center',
    width: 20,
    height: 20,
    paddingLeft: 5,
    paddingTop: 2,
  },
})

export default ReportGoalScreen
