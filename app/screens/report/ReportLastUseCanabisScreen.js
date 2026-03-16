import React, { useState, useContext } from 'react'
import { Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native'
import Button from '../../components/Button'
import RemindLabel from '../../components/RemindLabel'
import ProgressBar from '../../components/ProgressBar'
import { ReportStyles, CommonStyles } from '../../assets/Styles'
import SingleChoice from '../../components/SingleChoice'
import { Context } from '../../contexts/Context'
import BottomGradient from '../../components/BottomGradient'
import { lastUseCanabis } from '../../constants/Data'
import UpDownModal from '../../components/UpDownModal'
import _ from 'lodash'
import { MixpanelInstance } from '../../../Analytics'

const Hours = ['1', '2', '3', '4', '5', '6', '7', '8 or more']
const Days = ['1', '2', '3 or more']

const ReportLastUseCanabisScreen = props => {
  const context = useContext(Context)
  const [lastUse, setLastUse] = useState({})
  const [hourIndex, setHourIndex] = useState(0)
  const [dayIndex, setDayIndex] = useState(0)
  const [modalVisible, setModalVisible] = useState(false)
  const [modalType, setModalType] = useState()
  const [suffixLabels, setSuffixLabels] = useState(['', '', ''])

  const mixpanel = MixpanelInstance

  const handleButtonClick = () => {
    let lastUseKey = Object.keys(lastUse)[0]
    let lastUseValue = Object.values(lastUse)[0]

    var params = {}
    var trackingCopy = ''
    switch (lastUseKey) {
      case 'today':
        params = { hours: Hours[hourIndex] }
        trackingCopy = lastUseValue + ' - ' + `${Hours[hourIndex]}` + ' hours ago'
        break
      case 'beforeToday':
        params = { days: Days[dayIndex] }
        trackingCopy = lastUseValue + ' - ' + `${Days[dayIndex]}` + ' days ago'
        break
      case 'doNotKnow':
        params = lastUse
        trackingCopy = lastUseValue
        break
    }

    context.dispatch({
      type: 'SET_DATA',
      payload: {
        last_time_use_cannabis: params,
      },
    })

    mixpanel.track('SubmitReport_PrevUse', { use: trackingCopy })
    props.navigation.navigate('ReportExercise')
  }

  const onSelectedChanged = selectedData => {
    setLastUse(selectedData)
    setSuffixLabels(['', '', ''])

    switch (Object.keys(selectedData)[0]) {
      case 'today':
        setModalVisible(true)
        setModalType('hours')
        break
      case 'beforeToday':
        setModalVisible(true)
        setModalType('days')
        break
    }
  }

  const onClose = index => {
    switch (modalType) {
      case 'hours':
        setHourIndex(index)
        setSuffixLabels([` - ${Hours[index]} hours ago`, '', ''])
        break
      case 'days':
        setDayIndex(index)
        setSuffixLabels(['', ` - ${Days[index]} days ago`, ''])
        break
    }
    setModalVisible(false)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={7 / 13} />
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={ReportStyles.title}>When was your last session (before this one)?</Text>
        <SingleChoice
          data={lastUseCanabis}
          suffix={suffixLabels}
          onSelectedChanged={onSelectedChanged}
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <RemindLabel title={'PrevUse'} {...props} />
      <Button
        style={CommonStyles.button}
        onClick={handleButtonClick}
        disabled={_.keys(lastUse).length == 0}
      >
        NEXT
      </Button>
      {/* </BottomGradient> */}
      <UpDownModal
        modalTitle={'Please specify when:'}
        unit={modalType == 'hours' ? 'hours ago' : 'days ago'}
        defaultIndex={modalType == 'hours' ? hourIndex : dayIndex}
        visible={modalVisible}
        list={modalType == 'hours' ? Hours : Days}
        onClose={onClose}
      />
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

export default ReportLastUseCanabisScreen
