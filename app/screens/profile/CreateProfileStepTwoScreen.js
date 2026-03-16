import React, { useContext, useState, useRef } from 'react'
import { ScrollView, StyleSheet, SafeAreaView, Text } from 'react-native'
import Button from '../../components/Button'
import BottomGradient from '../../components/BottomGradient'
import { CommonStyles } from '../../assets/Styles'
import ProgressBar from '../../components/ProgressBar'
import { ethnicity, educationLevel, marital, employment } from '../../constants/Data'
import { Context } from '../../contexts/Context'
import _ from 'lodash'
import { MixpanelInstance } from '../../../Analytics'
import DropDownPicker from 'app/components/DropDownPicker'
import LabelButton from 'app/components/LabelButton'

const mixpanel = MixpanelInstance

const CreateProfileStepTwoScreen = props => {
  const { user, dispatch } = useContext(Context)
  const [userEthnicityIndex, setUserEthnicityIndex] = useState([])
  const [userEducationLevelIndex, setUserEducationLevelIndex] = useState(
    _.indexOf(ethnicity, user.profile.education_level),
  )
  const [userMaritalIndex, setUserMaritalIndex] = useState(_.indexOf(marital, user.profile.marital))
  const [userEmploymentIndex, setUserEmploymentIndex] = useState(
    _.indexOf(employment, user.profile.employment),
  )
  const ethnicityRef = useRef('ethnicityRef')
  const educationLevelRef = useRef('educationLevelRef')
  const maritalRef = useRef('maritalRef')
  const employmentRef = useRef('employmentRef')

  const handleButtonClick = () => {
    const payload = {
      ethnicity: userEthnicityIndex.map(index => _.keys(ethnicity)[index]),
      education_level: _.keys(educationLevel)[userEducationLevelIndex],
      marital: _.keys(marital)[userMaritalIndex],
      employment: _.keys(employment)[userEmploymentIndex],
    }
    dispatch({
      type: 'SET_EDIT_PROFILE_DATA',
      payload: _.omitBy(payload, item => {
        return item == 'preferNotToSay'
      }),
    })

    const mixpanelProperties = {
      ethnicity: userEthnicityIndex.map(index => _.values(ethnicity)[index]),
      education: _.values(educationLevel)[userEducationLevelIndex],
      maritalStatus: _.values(marital)[userMaritalIndex],
      employmentStatus: _.values(employment)[userEmploymentIndex],
    }
    mixpanel.track('Profile_AdditionQuestion', mixpanelProperties)
    props.navigation.navigate('CreateProfileStepUploadAvatar')
  }

  const onCloseModal = (index, type) => {
    switch (type) {
      case 'ethnicity':
        setUserEthnicityIndex(index)

        return
      case 'educationLevel':
        setUserEducationLevelIndex(index)

        return
      case 'marital':
        setUserMaritalIndex(index)

        return
      case 'employment':
        setUserEmploymentIndex(index)

        return
    }
  }

  const skip = () => {
    const payload = {
      ethnicity: undefined,
      education_level: undefined,
      marital: undefined,
      employment: undefined,
    }
    dispatch({
      type: 'SET_EDIT_PROFILE_DATA',
      payload: payload,
    })
    mixpanel.track('Profile_Skip', { step: 'AdditionQuestion' })
    props.navigation.navigate('CreateProfileStepUploadAvatar')
  }

  const onPressPrevoius = currentIndex => {
    switch (currentIndex) {
      case 1:
        ethnicityRef.current.focus()

        return
      case 2:
        educationLevelRef.current.focus()

        return
      case 3:
        maritalRef.current.focus()

        return
    }
  }

  const onPressNext = currentIndex => {
    switch (currentIndex) {
      case 0:
        educationLevelRef.current.focus()

        return
      case 1:
        maritalRef.current.focus()

        return
      case 2:
        employmentRef.current.focus()

        return
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={2 / 4} />
      <ScrollView style={styles.scrollView}>
        <Text style={styles.prompt}>
          {'Tell us a little bit more about yourself.\nDon’t worry, these questions are optional.'}
        </Text>
        <DropDownPicker
          ref={ethnicityRef}
          style={styles.dropDownPicker}
          showDefault
          title="What is your ethnicity?"
          modalTitle="Select ethnicity"
          withoutUnit={true}
          defaultIndex={userEthnicityIndex}
          list={_.values(ethnicity)}
          type="select"
          isMulti
          withNavigation
          isFirstInput
          onPressNext={() => onPressNext(0)}
          onClose={index => onCloseModal(index, 'ethnicity')}
        />
        <DropDownPicker
          ref={educationLevelRef}
          style={styles.dropDownPicker}
          showDefault
          title="What is your level of formal education?"
          modalTitle="Select education"
          withoutUnit={true}
          defaultIndex={userEducationLevelIndex == -1 ? 0 : userEducationLevelIndex}
          list={_.values(educationLevel)}
          type="select"
          withNavigation
          onPressPrevoius={() => onPressPrevoius(1)}
          onPressNext={() => onPressNext(1)}
          onClose={index => onCloseModal(index, 'educationLevel')}
        />
        <DropDownPicker
          ref={maritalRef}
          style={styles.dropDownPicker}
          showDefault
          title="What is your marital status?"
          modalTitle="Select marital status"
          withoutUnit={true}
          defaultIndex={userMaritalIndex == -1 ? 0 : userMaritalIndex}
          list={_.values(marital)}
          type="select"
          withNavigation
          onPressPrevoius={() => onPressPrevoius(2)}
          onPressNext={() => onPressNext(2)}
          onClose={index => onCloseModal(index, 'marital')}
        />
        <DropDownPicker
          ref={employmentRef}
          style={styles.dropDownPicker}
          showDefault
          title="What is your employment status?"
          modalTitle="Select employment status"
          withoutUnit={true}
          defaultIndex={userEmploymentIndex == -1 ? 0 : userEmploymentIndex}
          list={_.values(employment)}
          type="select"
          withNavigation
          isLastInput
          onPressPrevoius={() => onPressPrevoius(3)}
          onClose={index => onCloseModal(index, 'employment')}
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <Button
        style={[CommonStyles.button, { marginBottom: 8 }]}
        onClick={handleButtonClick}
        disabled={
          userEthnicityIndex.length < 1 ||
          userEducationLevelIndex < 0 ||
          userEducationLevelIndex < 0 ||
          userEmploymentIndex < 0
        }
      >
        NEXT
      </Button>
      <LabelButton style={styles.skip} onClick={skip}>
        SKIP
      </LabelButton>
      {/* </BottomGradient> */}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F5F9',
    flex: 1,
  },
  scrollView: {
    padding: 24,
  },
  title: {
    fontFamily: 'Quicksand-Medium',
    color: '#12162D',
    fontSize: 16,
  },
  dropDownPicker: {
    marginBottom: 24,
  },
  prompt: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    color: '#5E5F72',
    textAlign: 'center',
    marginBottom: 24,
  },
  skip: {
    marginBottom: 8,
  },
})

export default CreateProfileStepTwoScreen
