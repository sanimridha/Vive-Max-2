import React from 'react'
import { Text, StyleSheet, View, ScrollView, SafeAreaView } from 'react-native'
import Button from '../../components/Button'
import RemindLabel from '../../components/RemindLabel'
import Line from '../../components/Line'
import ProgressBar from '../../components/ProgressBar'
import { windowWidth, windowHeight } from 'app/constants/Layout'
import { MixpanelInstance } from '../../../Analytics'

const ReportInitialSubmitScreen = props => {
  const mixpanel = MixpanelInstance

  const handleContinue = () => {
    props.navigation.navigate('ReportTimeSession')
    mixpanel.track('ContinueReportAfterRatings')
  }

  const handleGoHome = () => {
    mixpanel.track('StopReportAfterRatings')
    Promise.all([props.navigation.popToTop({ immediate: true })]).then(() =>
      props.navigation.navigate('Home'),
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={5 / 13} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Your rating has been logged</Text>
        <View style={styles.subContainer}>
          <Text style={styles.label}>{'Improve your results over time'}</Text>
          <Button style={styles.button} displayArrow={false} onClick={handleContinue}>
            CONTINUE YOUR REPORT
          </Button>
          <RemindLabel title={'ContinueReportAfterRatings'} label={'Why continue?'} {...props} />
        </View>
        <View style={styles.lineContainer}>
          <Line style={styles.line} />
          <Text style={styles.orLabel}>or</Text>
          <Line style={styles.line} />
        </View>
        <View style={styles.subContainer}>
          <Text style={styles.label}>{'Track products and doses only'}</Text>
          <Button style={styles.button} displayArrow={false} displayOutline onClick={handleGoHome}>
            RETURN HOME NOW
          </Button>
          <RemindLabel title={'StopReportAfterRatings'} label={'Why stop here?'} {...props} />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: windowWidth * 0.05,
    color: '#12162D',
    marginTop: windowHeight * 0.054,
    marginBottom: windowHeight * 0.054,
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    marginBottom: -30,
  },
  subContainer: {
    marginHorizontal: 0,
    marginBottom: 20,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingBottom: 24,
  },
  label: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    lineHeight: 27,
    color: '#12162D',
    marginTop: 24,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  button: {
    width: windowWidth - 96,
    marginTop: 24,
  },
  line: {
    backgroundColor: '#d8d8d8',
    width: '40%',
  },
  orLabel: {
    color: '#5E5F72',
    fontSize: 16,
  },
  lineContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 4,
  },
})

export default ReportInitialSubmitScreen
