import React, { useState, useContext, useLayoutEffect } from 'react'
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
import { setToken, saveUser, setTimeStampOfLastGetProfile } from 'app/utils/Storage'
import { showError } from '../../utils/Toast'
import _ from 'lodash'
import { SignInNavigationOptions } from '../../navigation/NavigationOptions'
import { Context } from 'app/contexts/Context'
import { isBanned } from 'app/utils/Validation'
import { MixpanelInstance, configOneSignal } from '../../../Analytics'
import { CommonStyles } from 'app/assets/Styles'
import BottomGradient from 'app/components/BottomGradient'
import SafeAreaView from 'react-native-safe-area-view'
import DeviceInfo from 'react-native-device-info'
import { regEmail } from 'app/constants/Data'
import { userSigninApi, getAuthHashApi } from 'app/services/UserApi'

const SignInScreen = props => {
  const [userInfo, setUserInfo] = useState({})
  const [errorText, setErrorText] = useState({
    email: '',
    password: '',
  })

  const { dispatch } = useContext(Context)

  const mixpanel = MixpanelInstance
  const { navigation } = props

  useLayoutEffect(() => {
    navigation.setOptions(SignInNavigationOptions)
  }, [navigation])

  const signIn = async () => {
    Keyboard.dismiss()

    let emailErrorText = ''
    let passwordErrorText = ''

    if (userInfo.email == undefined || userInfo.email.length === 0) {
      emailErrorText = 'Email cannot be empty.'
    } else if (!regEmail.test(userInfo.email)) {
      emailErrorText = 'Invalid email address format.'
    }

    if (userInfo.password == undefined || userInfo.password.length === 0) {
      passwordErrorText = 'Password cannot be empty.'
    }

    if (emailErrorText || passwordErrorText) {
      setErrorText({
        ...errorText,
        email: emailErrorText,
        password: passwordErrorText,
      })

      return
    }

    try {
      setErrorText({
        email: '',
        password: '',
      })

      const response = await userSigninApi({
        email: userInfo.email,
        password: userInfo.password,
        username: userInfo.userName,
      })
      const { data } = response
      const { user, jwt_token } = data
      const { id, email } = user

      await setToken(jwt_token)
      await saveUser(user)

      dispatch({
        type: 'SET_PROFILE',
        payload: user,
      })

      setTimeStampOfLastGetProfile()

      mixpanel.identify(email)
      mixpanel.getPeople().set({ $email: email })

      const distinctId = await mixpanel.getDistinctId()
      const authHashData = await getAuthHashApi(distinctId)
      const { authHash } = authHashData.data
      configOneSignal(distinctId, authHash)

      props.navigation.navigate('Main')
    } catch (error) {
      console.log(JSON.stringify(error))
      if (await isBanned(error.response, props, dispatch)) return

      const status = _.get(error, 'response.data.status')
      const message = _.get(error, 'response.data.message') || _.get(error, 'message')

      switch (status) {
        case 414:
          setErrorText({
            ...errorText,
            email: message,
            password: message,
          })
          break
        default:
          if (_.includes(message, 'must be a valid email')) {
            // TODO: because the server use joi email valiation is more strict than client side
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

  const keyboardVerticalOffset = Platform.OS === 'ios' ? (DeviceInfo.hasNotch() ? 84 : 64) : 0

  const forgotPassword = () => {
    props.navigation.navigate('ForgotPassword')
  }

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
              testID="email-input"
              type={InputType.email}
              title="Email"
              placeHolder="Email"
              style={styles.input}
              errorText={errorText.email}
              onChangeText={email => {
                setUserInfo({ ...userInfo, email: email })
                setErrorText({ ...errorText, email: '', password: '' })
              }}
            />
            <Input
              testID="password-input"
              type={InputType.password}
              title="Password"
              placeHolder="Password"
              style={styles.input}
              errorText={errorText.password}
              onChangeText={password => {
                setUserInfo({ ...userInfo, password: password })
                setErrorText({ ...errorText, email: '', password: '' })
              }}
            />
            <TouchableOpacity onPress={forgotPassword} testID="forgot-password-button">
              <Text style={styles.forgotPassword}>Forgot password?</Text>
            </TouchableOpacity>
          </ScrollView>
          {/* <BottomGradient> */}
          <Button
            testID="sign-in-button"
            style={CommonStyles.button}
            onClick={signIn}
            displayArrow={false}
          >
            SIGN IN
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

export default SignInScreen
