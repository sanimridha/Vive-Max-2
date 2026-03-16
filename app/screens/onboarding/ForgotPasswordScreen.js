import React, { useState } from 'react'
import {
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native'
import { InputType, Input } from '../../components/Input'
import Button from '../../components/Button'
import ConfirmModal from '../../components/ConfirmModal'
import _ from 'lodash'
import { CommonStyles } from 'app/assets/Styles'
import BottomGradient from 'app/components/BottomGradient'
import SafeAreaView from 'react-native-safe-area-view'
import DeviceInfo from 'react-native-device-info'
import { regEmail } from 'app/constants/Data'
import { userForgotPassword } from 'app/services/UserApi'

const ForgotPasswordScreen = props => {
  const keyboardVerticalOffset = Platform.OS === 'ios' ? (DeviceInfo.hasNotch() ? 84 : 64) : 0

  const [visiableModal, setVisiableModal] = useState(false)
  const [errorText, setErrorText] = useState({
    email: '',
  })
  const [email, setEmail] = useState()

  const resetPassword = async () => {
    Keyboard.dismiss()
    if (email === undefined || email.length === 0) {
      setErrorText({
        email: 'Email cannot be empty.',
      })

      return
    }

    if (!regEmail.test(email)) {
      setErrorText({
        email: 'Invalid email address format.',
      })

      return
    }

    try {
      const response = await userForgotPassword(email)
      if (response.status === 200) {
        setVisiableModal(true)
      } else {
        setErrorText({ email: _.get(response, 'data.message') })
      }
    } catch (error) {
      console.log(error)
      setErrorText({
        email: _.get(error, 'response.data.message') || error.message,
      })
    }
  }

  const goBack = () => {
    props.navigation.pop()
  }

  const actionYes = () => {
    setVisiableModal(false)
    props.navigation.navigate('Signin')
  }

  const render = () => {
    return (
      <SafeAreaView style={styles.baseView} forceInset={{ top: 'never', bottom: 'always' }}>
        <KeyboardAvoidingView
          style={styles.baseView}
          behavior={Platform.OS === 'ios' ? 'padding' : null}
          keyboardVerticalOffset={keyboardVerticalOffset}
        >
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            <Input
              testID="email-input"
              type={InputType.email}
              title="Email"
              placeHolder="Email"
              style={styles.input}
              errorText={errorText.email}
              onChangeText={email => {
                setEmail(email)
                setErrorText({ email: '' })
              }}
            />
            <TouchableOpacity onPress={goBack} testID="remember-action">
              <Text style={styles.goBack}>I remember it now!</Text>
            </TouchableOpacity>
          </ScrollView>
          {/* <BottomGradient> */}
          <Button
            testID="reset-password-button"
            style={CommonStyles.button}
            displayArrow={false}
            onClick={resetPassword}
          >
            FORGOT PASSWORD
          </Button>
          {/* </BottomGradient> */}
          {/* eslint-disable-next-line max-len */}
          <ConfirmModal
            testID="confirmation-modal"
            visible={visiableModal}
            actionYes={actionYes}
            title="Check your email inbox"
            titleStyle={{ fontSize: 20, fontFamily: 'Quicksand-Bold' }}
            label={
              /* eslint-disable-next-line max-len */
              'An email with a link to reset your password will be sent to you if the email address provided is valid.'
            }
            positive="BACK TO SIGN IN"
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    )
  }

  return render()
}

const styles = StyleSheet.create({
  baseView: {
    backgroundColor: '#F3F5F9',
    flex: 1,
  },
  scrollView: {
    flex: 1,
    marginHorizontal: 24,
  },
  input: {
    marginTop: 16,
  },
  goBack: {
    color: '#832EA1',
    fontFamily: 'Quicksand-Bold',
    fontSize: 12,
    marginTop: 24,
    textAlign: 'center',
  },
})

export default ForgotPasswordScreen
