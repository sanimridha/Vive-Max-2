import React, { useState, useContext } from 'react'
import { ScrollView, StyleSheet, Text, View, SafeAreaView } from 'react-native'
import Button from '../../components/Button'
import RemindLabel from '../../components/RemindLabel'
import ProgressBar from '../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../assets/Styles'
import SingleCardChoice from '../../components/SingleCardChoice'
import { deviceData } from '../../constants/Data'
import { Context } from '../../contexts/Context'
import BottomGradient from '../../components/BottomGradient'
import { MixpanelInstance } from '../../../Analytics'

const ReportDeviceScreen = props => {
  const context = useContext(Context)
  const [data, setData] = useState({})
  const mixpanel = MixpanelInstance

  const handleButtonClick = () => {
    context.dispatch({
      type: 'SET_DATA',
      payload: {
        device: Object.keys(data)[0],
      },
    })
    mixpanel.track('SubmitReport_Device', { device: Object.keys(data)[0] })
    props.navigation.navigate('ReportHelpAchieveGoal')
  }

  const onSelectedChanged = selectedData => {
    setData(selectedData)
  }

  const renderDevice = () => {
    return (
      <View>
        <Text style={ReportStyles.title}>What device did you use?</Text>
        <SingleCardChoice
          selectedData={data}
          type={'device'}
          data={deviceData}
          onSelectedChanged={onSelectedChanged}
          single={false}
        />
      </View>
    )
  }

  const buttonDisable = () => {
    return Object.keys(data).length == 0
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={4 / 13} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {renderDevice()}
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'Device'} {...props} />
      <Button style={CommonStyles.button} onClick={handleButtonClick} disabled={buttonDisable()}>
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
  line: {
    marginTop: 24,
  },
})

export default ReportDeviceScreen
