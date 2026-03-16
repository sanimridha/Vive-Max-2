import React, { useState, useContext } from 'react'
import { Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native'
import Button from '../../../components/Button'
import RemindLabel from '../../../components/RemindLabel'
import ProgressBar from '../../../components/ProgressBar'
import { windowWidth } from '../../../constants/Layout'
import { ReportStyles, CommonStyles } from '../../../assets/Styles'
import SingleChoice from '../../../components/SingleChoice'
import { Context } from '../../../contexts/Context'
import BottomGradient from '../../../components/BottomGradient'
import { settingOfUsingCannabis } from '../../../constants/Data'

const ReportSettingScreen = props => {
  const context = useContext(Context)
  const [data, setData] = useState({})

  const handleButtonClick = () => {
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        setting_of_using_cannabis: Object.keys(data),
      },
    })
    props.navigation.navigate('ReportWhom')
  }

  const onSelectedChanged = selectedData => {
    setData(selectedData)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={4 / 6} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>What best describes your physical setting?</Text>
        <SingleChoice
          data={settingOfUsingCannabis}
          style={styles.content}
          onSelectedChanged={onSelectedChanged}
          itemStyle={styles.labelCell}
          labelCenter={true}
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'WhereYouAre'} {...props} />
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
    height: 54,
    width: (windowWidth - 61) / 2,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
})

export default ReportSettingScreen
