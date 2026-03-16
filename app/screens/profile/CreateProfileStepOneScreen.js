import React, { useState, useContext, useEffect, useRef } from 'react'
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native'
import Button from '../../components/Button'
import BottomGradient from '../../components/BottomGradient'
import { CommonStyles } from '../../assets/Styles'
import ProgressBar from '../../components/ProgressBar'
import DropDownPicker from '../../components/DropDownPicker'
import Slider from '@react-native-community/slider'
import SliderThumb from '../../assets/images/slider-thumb.png'
import { gender } from '../../constants/Data'
import { Context } from '../../contexts/Context'
import _ from 'lodash'
import { MixpanelInstance } from '../../../Analytics'

const mixpanel = MixpanelInstance
const feetData = [0, 1, 2, 3, 4, 5, 6, 7, 8]
const inchesData = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]

const CreateProfileStepOneScreen = props => {
  const { user, dispatch } = useContext(Context)
  const [genderIndex, setGenderIndex] = useState(_.indexOf(gender, user.profile?.gender))
  const [birthday, setBirthday] = useState(undefined)
  const [weight, setWeight] = useState(user.profile?.weight || 0)
  const [ftIndex, setFtIndex] = useState(
    user.profile?.height?.feet ? _.indexOf(feetData, user.profile.height.feet) : 0,
  )
  const [inIndex, setInIndex] = useState(
    user.profile?.height?.inches ? _.indexOf(inchesData, user.profile?.height?.inches) : 0,
  )
  const genderRef = useRef('genderRef')
  const birthdayRef = useRef('birthdayRef')
  const heightRef = useRef('heightRef')

  useEffect(() => {
    mixpanel.track('Profile_Start')
  }, [])

  const onCloseModal = (index, type) => {
    switch (type) {
      case 'gender':
        setGenderIndex(index)

        return
    }
  }

  const onCloseDatePickerModal = selectedDate => {
    setBirthday(selectedDate)
  }

  const handleButtonClick = () => {
    const payload = {
      gender: _.keys(gender)[genderIndex],
      date_of_birth: birthday,
      height: {
        feet: feetData[ftIndex],
        inches: inchesData[inIndex],
      },
      weight: weight || 99,
    }
    dispatch({
      type: 'SET_EDIT_PROFILE_DATA',
      payload: _.omitBy(payload, item => {
        return item == 'preferNotToSay'
      }),
    })

    const dtf = new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', day: '2-digit' })
    const [{ value: mo }, , { value: da }, , { value: ye }] = dtf.formatToParts(birthday)
    mixpanel.track('Profile_PersonalInfo', {
      ..._.omit(payload, 'date_of_birth'),
      birthday: `${mo} ${da} ${ye}`,
    })
    props.navigation.navigate('CreateProfileStepUploadAvatar')
  }

  const onChangeSlider = index => {
    setWeight(index)
  }

  const onClose = (ftIndex, inIndex) => {
    setFtIndex(ftIndex)
    setInIndex(inIndex)
  }

  const poundsNumber = weight => {
    if (weight == 99) {
      return '< 100'
    } else if (weight == 301) {
      return '> 300'
    }

    return weight
  }

  const onPressPrevoius = currentIndex => {
    switch (currentIndex) {
      case 1:
        genderRef.current.focus()

        return
      case 2:
        birthdayRef.current.focus()

        return
    }
  }

  const onPressNext = currentIndex => {
    switch (currentIndex) {
      case 0:
        birthdayRef.current.focus()

        return
      case 1:
        heightRef.current.focus()

        return
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={1 / 4} />
      <ScrollView style={styles.scrollView}>
        <Text style={styles.prompt}>
          A profile that is 100% complete will help us make the most accurate product
          recommendations.
        </Text>
        <Text style={styles.title}>What is your gender?</Text>
        <DropDownPicker
          ref={genderRef}
          style={styles.dropDownPicker}
          showDefault
          modalTitle="Select gender"
          withoutUnit={true}
          defaultIndex={genderIndex == -1 ? 0 : genderIndex}
          list={_.values(gender)}
          type="select"
          withNavigation
          isFirstInput
          onPressNext={() => onPressNext(0)}
          onClose={index => onCloseModal(index, 'gender')}
        />
        <DropDownPicker
          ref={birthdayRef}
          style={styles.dropDownPicker}
          showDefault
          modalTitle="Select date"
          title="When is your birthday?"
          type="datePicker"
          withNavigation
          onPressPrevoius={() => onPressPrevoius(1)}
          onPressNext={() => onPressNext(1)}
          date={
            birthday
              ? birthday
              : user.profile.date_of_birth
              ? new Date(user.profile.date_of_birth)
              : new Date()
          }
          onClose={onCloseDatePickerModal}
        />
        <DropDownPicker
          ref={heightRef}
          style={styles.dropDownPicker}
          showDefault
          rightData={inchesData}
          defaultIndex={ftIndex}
          defaultRightIndex={inIndex}
          modalTitle="Select height"
          title="Height"
          unit="ft"
          rightUnit="in"
          list={feetData}
          type="select"
          withNavigation
          isLastInput
          onPressPrevoius={() => onPressPrevoius(2)}
          onClose={onClose}
        />
        <Text style={styles.title}>Weight</Text>
        <View style={styles.weightContainer}>
          <Text style={styles.weightLabel}>{poundsNumber(weight)} Pounds</Text>
        </View>
        <Slider
          thumbImage={SliderThumb}
          style={styles.slider}
          minimumValue={99}
          maximumValue={301}
          step={1}
          minimumTrackTintColor="#832EA1"
          maximumTrackTintColor="#C2C4C7"
          value={weight}
          onValueChange={onChangeSlider}
        />
      </ScrollView>
      {/* <BottomGradient> */}
      <Button
        style={CommonStyles.button}
        onClick={handleButtonClick}
        disabled={genderIndex < 0 || birthday == undefined || (!ftIndex && !inIndex)}
      >
        NEXT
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
  scrollView: {
    padding: 24,
  },
  title: {
    fontFamily: 'Quicksand-Medium',
    color: '#12162D',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weightContainer: {
    backgroundColor: '#832EA1',
    borderRadius: 6,
    marginTop: 10,
    marginBottom: 10,
    width: 100,
    alignItems: 'center',
  },
  weightLabel: {
    color: 'white',
    paddingVertical: 6,
    fontSize: 14,
    fontFamily: 'MaisonNeue-Bold',
  },
  prompt: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    color: '#5E5F72',
    textAlign: 'center',
    marginBottom: 24,
  },
  dropDownPicker: {
    marginBottom: 24,
  },
  slider: {
    marginBottom: 30,
  },
})

export default CreateProfileStepOneScreen
