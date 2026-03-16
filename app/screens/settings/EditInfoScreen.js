import React, { useState, useContext, useEffect, useRef, useLayoutEffect } from 'react'
import { View, Text, ScrollView, StyleSheet, SafeAreaView, Modal } from 'react-native'
import Button from '../../components/Button'
import { InputType, Input } from '../../components/Input'
import BottomGradient from '../../components/BottomGradient'
import { CommonStyles } from '../../assets/Styles'
import DropDownPicker from '../../components/DropDownPicker'
import Slider from '@react-native-community/slider'
import SliderThumb from '../../assets/images/slider-thumb.png'
import { gender } from '../../constants/Data'
import { Context } from '../../contexts/Context'
import _ from 'lodash'
import { MixpanelInstance } from '../../../Analytics'
import {
  saveUser,
  setInCompleteYourProfileFlow,
  setTimeStampOfLastGetProfile,
} from 'app/utils/Storage'
import { windowWidth } from 'app/constants/Layout'
import { showError } from 'app/utils/Toast'
import { getUserProfileApi, completeUserProfileApi } from '../../services/UserApi'

const mixpanel = MixpanelInstance
const feetData = [0, 1, 2, 3, 4, 5, 6, 7, 8]
const inchesData = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]

const EditInfoScreen = props => {
  const { user, dispatch } = useContext(Context)
  const [username, setUsername] = useState(user.username)
  const [email, setEmail] = useState(user.email)
  const [genderIndex, setGenderIndex] = useState(_.indexOf(_.keys(gender), user.profile?.gender))
  const [birthday, setBirthday] = useState(
    user.profile?.date_of_birth ? new Date(user.profile.date_of_birth) : new Date(),
  )
  const [weight, setWeight] = useState(user.profile?.weight)
  const [ftIndex, setFtIndex] = useState(
    user.profile?.height?.feet ? _.indexOf(feetData, user.profile.height.feet) : 0,
  )
  const [inIndex, setInIndex] = useState(
    user.profile?.height?.inches ? _.indexOf(inchesData, user.profile.height.inches) : 0,
  )
  const genderRef = useRef('genderRef')
  const birthdayRef = useRef('birthdayRef')
  const heightRef = useRef('heightRef')
  const [modalVisible, setModalVisible] = useState(false)
  const [emailChanged, setEmailChanged] = useState(false)

  const [errorText, setErrorText] = useState({
    username: '',
    email: '',
  })

  useEffect(() => {
    mixpanel.track('Profile_Info_Edit_Start')
  }, [])

  useEffect(() => {
    const timer1 = setTimeout(() => onChangeSlider(user.profile?.weight), 200)
    return () => {
      clearTimeout(timer1)
    }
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

  const handleButtonClick = async () => {
    try {
      const params = {
        username: username,
        email: email,
        gender: _.keys(gender)[genderIndex],
        date_of_birth: birthday,
        height: {
          feet: feetData[ftIndex],
          inches: inchesData[inIndex],
        },
        weight: weight || 99,
      }
      await completeUserProfileApi(params)
      const response = await getUserProfileApi()
      if (response.data) {
        setEmailChanged(user.email !== response.data.email)
        dispatch({
          type: 'SET_PROFILE',
          payload: response.data,
        })
        saveUser(response.data)
        setInCompleteYourProfileFlow('false')
        mixpanel.track('Profile_Info_Edited')
        setTimeStampOfLastGetProfile()
        setModalVisible(true)
      }
    } catch (error) {
      const status = _.get(error, 'response.data.status')
      const message = _.get(error, 'response.data.message') || _.get(error, 'message')
      mixpanel.track('EditProfileError', { error: message })
      switch (status) {
        case 410:
        case 412:
          setErrorText({
            ...errorText,
            username: message,
          })
          break
        case 411:
          setErrorText({
            ...errorText,
            email: message,
          })
          break
        default:
          if (_.includes(message, 'must be a valid email')) {
            setErrorText({
              ...errorText,
              email: 'Invalid email address format.',
            })
          } else {
            showError(message)
          }
          break
      }
    }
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
      <ScrollView style={styles.scrollView}>
        <Input
          title="Username"
          placeHolder="Username 4+ characters"
          style={styles.input}
          maxLength={32}
          initialValue={username}
          errorText={errorText.username}
          onChangeText={un => {
            setUsername(un)
            setErrorText({ ...errorText, username: '' })
          }}
        />
        <Input
          type={InputType.email}
          title="Email"
          placeHolder="Email address"
          style={styles.input}
          initialValue={email}
          errorText={errorText.email}
          onChangeText={e => {
            setEmail(e)
            setErrorText({ ...errorText, email: '' })
          }}
        />
        <Text style={styles.title}>Gender</Text>
        <DropDownPicker
          ref={genderRef}
          style={styles.dropDownPicker}
          showDefault={false}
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
          showDefault={false}
          modalTitle="Select date"
          title="Date of Birth"
          type="datePicker"
          withNavigation
          onPressPrevoius={() => onPressPrevoius(1)}
          onPressNext={() => onPressNext(1)}
          date={birthday}
          onClose={onCloseDatePickerModal}
        />
        <DropDownPicker
          ref={heightRef}
          style={styles.dropDownPicker}
          showDefault={false}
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
        SAVE
      </Button>
      <Modal visible={modalVisible} animationType="fade" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.bg}>
            {emailChanged ? (
              <>
                <Text style={styles.modalTitle}>Check your email inbox</Text>
                <Text style={styles.modalSubTitle}>
                  Follow the link in the email we sent {email} to confirm your email address and
                  help secure your account.
                </Text>
              </>
            ) : (
              <Text style={styles.modalTitle}>Changes Saved</Text>
            )}
            <Button
              displayArrow={false}
              style={CommonStyles.button}
              onClick={() => {
                setModalVisible(false)
                props.navigation.navigate('EditProfile')
              }}
            >
              OK
            </Button>
          </View>
        </View>
      </Modal>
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
  input: {
    marginBottom: 24,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0000007F',
    borderRadius: 10,
  },
  bg: {
    paddingHorizontal: 24,
    borderRadius: 10,
    width: windowWidth * 0.88,
    backgroundColor: 'white',
    alignContent: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    lineHeight: 28,
    color: '#12162D',
    marginTop: 30,
    textAlign: 'center',
  },
  modalSubTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 13,
    lineHeight: 20,
    color: '#5E5F72',
    marginTop: 10,
    paddingHorizontal: 16,
    textAlign: 'center',
  },
})

export default EditInfoScreen
