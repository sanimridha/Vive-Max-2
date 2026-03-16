import React, { useState } from 'react'
import { StyleSheet, KeyboardAvoidingView, Platform, Keyboard, ScrollView } from 'react-native'
import { InputType, Input } from '../../components/Input'
import Button from '../../components/Button'
import { CommonStyles } from 'app/assets/Styles'
import BottomGradient from 'app/components/BottomGradient'
import SafeAreaView from 'react-native-safe-area-view'

import DeviceInfo from 'react-native-device-info'
import { MixpanelInstance } from '../../../Analytics'
import { getUserProfileApi, completeUserProfileApi } from '../../services/UserApi'

const regMatchSpace = /\s/

const ChangePasswordScreen = props => {
  const [userInfo, setUserInfo] = useState({})
  const [errorText, setErrorText] = useState({
    password: '',
    confirm: '',
  })

  const mixpanel = MixpanelInstance

  const changePassword = async () => {
    Keyboard.dismiss()
    let passwordErrorText = ''
    let confirmErrorText = ''

    if (userInfo.password == undefined || userInfo.password.length === 0) {
      passwordErrorText = 'Password cannot be empty.'
    } else if (userInfo.password.length < 6 || userInfo.password.length > 32) {
      passwordErrorText = 'Password must be 6-32 characters long.'
    } else if (regMatchSpace.test(userInfo.password)) {
      passwordErrorText = 'Password cannot contain any spaces.'
    }

    if (userInfo.password && userInfo.password !== userInfo.confirm) {
      confirmErrorText = 'Passwords do not match!'
    }

    if (confirmErrorText || passwordErrorText) {
      setErrorText({
        ...errorText,
        confirm: confirmErrorText,
        password: passwordErrorText,
      })

      return
    }

    try {
      setErrorText({
        confirm: '',
        password: '',
      })
      const params = {
        password: userInfo.password,
      }

      await completeUserProfileApi(params)
      const response = await getUserProfileApi()
      if (response.data) {
        mixpanel.track('Changed_Password')
        props.navigation.navigate('ChangePasswordSuccess')
      }
    } catch (error) {
      console.log('change password error', error)
    }
  }

  const keyboardVerticalOffset = Platform.OS === 'ios' ? (DeviceInfo.hasNotch() ? 84 : 64) : 0

  const render = () => {
    return (
      <SafeAreaView style={styles.baseView} forceInset={{ top: 'never', bottom: 'always' }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : null}
          keyboardVerticalOffset={keyboardVerticalOffset}
        >
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            <Input
              type={InputType.password}
              title="New Password"
              placeHolder="New password"
              style={styles.input}
              errorText={errorText.password}
              onChangeText={password => {
                setUserInfo({ ...userInfo, password: password })
                setErrorText({ ...errorText, password: '', confirm: '' })
              }}
            />
            <Input
              type={InputType.password}
              title="Confirm New Password"
              placeHolder="Confirm new password"
              style={styles.input}
              errorText={errorText.confirm}
              onChangeText={confirm => {
                setUserInfo({ ...userInfo, confirm: confirm })
                setErrorText({ ...errorText, password: '', confirm: '' })
              }}
            />
          </ScrollView>
          {/* <BottomGradient> */}
          <Button style={CommonStyles.button} onClick={changePassword} displayArrow={false}>
            CHANGE PASSWORD
          </Button>
          {/* </BottomGradient> */}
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
  forgotPassword: {
    color: '#832EA1',
    fontFamily: 'Quicksand-Bold',
    fontSize: 12,
    marginTop: 24,
    textAlign: 'center',
  },
})

export default ChangePasswordScreen
