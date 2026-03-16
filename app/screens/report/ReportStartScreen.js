import React from 'react'
import { ScrollView, StyleSheet, Text, View, SafeAreaView } from 'react-native'
// import SafeAreaView from 'react-native-safe-area-view'
import Button from 'app/components/Button'
import { ReportStyles, CommonStyles } from 'app/assets/Styles'
import BottomGradient from 'app/components/BottomGradient'
import { MixpanelInstance } from '../../../Analytics'

const mixpanel = MixpanelInstance
const data = [
  {
    title: 'How it works:',
    labels: [
      'Select your goals and the product you used',
      'Rate how well it worked towards your goals',
      'Keep track of dose and other factors',
    ],
    backgroundColor: '#40BE48',
  },
  {
    title: 'Why add experiences:',
    labels: [
      'Discover actionable insights that can improve your results',
      'Find new products and routines that help you achieve your goals',
      'Keep track of the products and doses that work best for you',
    ],
    backgroundColor: '#40BE48',
  },
]

const Cell = props => {
  const { title, labels, backgroundColor } = props

  return (
    <View style={[styles.cell, { backgroundColor: backgroundColor }]}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.cellContent}>
        {labels.map((item, index) => {
          return (
            <View key={`${index}`} style={styles.labelContainer}>
              <Text style={styles.labelIndex}>{index + 1}</Text>
              <Text style={styles.label}>{item}</Text>
            </View>
          )
        })}
      </View>
    </View>
  )
}

const ReportStartScreen = props => {
  const { route, navigation } = props
  const { source } = route.params || 'Home'

  const handleButtonClick = () => {
    mixpanel.track('SubmitReportStart', { source: source })
    navigation.navigate('ReportGoal')
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={[ReportStyles.title, { textAlign: 'center', marginBottom: 16 }]}>
          Create confidential reports to get better results
        </Text>
        {data.map((item, index) => {
          return <Cell key={index} {...item} />
        })}
      </ScrollView>
      {/* <BottomGradient> */}
      <Button style={[CommonStyles.button, { marginVertical: 20 }]} onClick={handleButtonClick}>
        BEGIN
      </Button>
      {/* </BottomGradient> */}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F5F9',
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    marginBottom: -30,
  },
  cell: {
    backgroundColor: 'red',
    flexDirection: 'column',
    marginBottom: 20,
    borderRadius: 10,
  },
  sectionTitle: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 16,
    lineHeight: 22,
    color: 'white',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 10,
  },
  label: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 22,
    color: '#5E5F72',
    marginLeft: 13,
    marginRight: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    marginBottom: 17,
  },
  labelIndex: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 10,
    textAlign: 'center',
    borderColor: '#74758C',
    borderWidth: 1.7,
    width: 22,
    height: 22,
    paddingTop: 3,
    borderRadius: 11,
    color: '#5E5F71',
  },
  cellContent: {
    paddingLeft: 14,
    paddingRight: 20,
    paddingTop: 15,
    paddingBottom: 5,
    backgroundColor: 'white',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
})

export default ReportStartScreen
