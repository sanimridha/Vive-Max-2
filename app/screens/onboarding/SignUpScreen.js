import React, { useState, useContext, useLayoutEffect } from 'react'
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Text,
  Keyboard,
  ScrollView,
} from 'react-native'
import { InputType, Input } from '../../components/Input'
import Button from '../../components/Button'
import { setToken, saveUser, setTimeStampOfLastGetProfile } from 'app/utils/Storage'
import { showError } from '../../utils/Toast'
import { SignUpNavigationOptions } from '../../navigation/NavigationOptions'
import _ from 'lodash'
import { Context } from 'app/contexts/Context'
import { MixpanelInstance, configOneSignal } from '../../../Analytics'
import { CommonStyles } from 'app/assets/Styles'
import BottomGradient from 'app/components/BottomGradient'
import SafeAreaView from 'react-native-safe-area-view'
import DeviceInfo from 'react-native-device-info'
import { regEmail } from 'app/constants/Data'
import { userSignupApi, getAuthHashApi } from 'app/services/UserApi'

const regUsername = /^[A-Za-z0-9.]*$/
const regMatchSpace = /\s/

const SignUpScreen = props => {
  const [userInfo, setUserInfo] = useState({})
  const [errorText, setErrorText] = useState({
    username: '',
    email: '',
    password: '',
  })
  const { dispatch } = useContext(Context)
  const { navigation } = props

  const mixpanel = MixpanelInstance

  useLayoutEffect(() => {
    navigation.setOptions(SignUpNavigationOptions)
  }, [navigation])

  const signUp = async () => {
    Keyboard.dismiss()

    let usernameErrorText = ''
    let emailErrorText = ''
    let passwordErrorText = ''

    if (userInfo.userName == undefined || userInfo.userName.length === 0) {
      usernameErrorText = 'Username cannot be empty.'
    } else if (regMatchSpace.test(userInfo.userName)) {
      usernameErrorText = 'Username cannot contain any spaces.'
    } else if (
      userInfo.userName.length < 4 ||
      userInfo.userName.length > 32 ||
      !regUsername.test(userInfo.userName) ||
      _.split(userInfo.userName, '.').length > 2
    ) {
      usernameErrorText =
        'Username can only contain letters, numbers, no more than one period (.) and must be 4-32 characters long.'
    }
    if (userInfo.email == undefined || userInfo.email.length === 0) {
      emailErrorText = 'Email cannot be empty.'
    } else if (!regEmail.test(userInfo.email)) {
      emailErrorText = 'Invalid email address format.'
    }

    if (userInfo.password == undefined || userInfo.password.length === 0) {
      passwordErrorText = 'Password cannot be empty.'
    } else if (userInfo.password.length < 6 || userInfo.password.length > 32) {
      passwordErrorText = 'Password must be 6-32 characters long.'
    } else if (regMatchSpace.test(userInfo.password)) {
      passwordErrorText = 'Password cannot contain any spaces.'
    }

    if (usernameErrorText || emailErrorText || passwordErrorText) {
      setErrorText({
        ...errorText,
        username: usernameErrorText,
        email: emailErrorText,
        password: passwordErrorText,
      })

      return
    }

    try {
      setErrorText({
        username: '',
        email: '',
        password: '',
      })

      const response = await userSignupApi({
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

      mixpanel.alias(email)
      mixpanel.getPeople().set({ $email: email })
      mixpanel.track('AccountCreated', { type: 'email' })

      const distinctId = await mixpanel.getDistinctId()
      const authHashData = await getAuthHashApi(distinctId)
      const { authHash } = authHashData.data
      configOneSignal(distinctId, authHash)

      props.navigation.navigate('Main')
    } catch (error) {
      const status = _.get(error, 'response.data.status')
      const message = _.get(error, 'response.data.message') || _.get(error, 'message')

      mixpanel.track('SignupError', { error: message })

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
        case 413:
          setErrorText({
            ...errorText,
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

  const render = () => {
    return (
      <SafeAreaView style={styles.baseView} forceInset={{ top: 'never', bottom: 'always' }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : null}
          keyboardVerticalOffset={keyboardVerticalOffset}
        >
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.contentView}>
              <Input
                testID="username-input"
                title="Username"
                placeHolder="Username 4+ characters"
                style={styles.input}
                maxLength={32}
                errorText={errorText.username}
                onChangeText={userName => {
                  setUserInfo({ ...userInfo, userName: userName })
                  setErrorText({ ...errorText, username: '' })
                }}
              />
              <Input
                testID="email-input"
                type={InputType.email}
                title="Email"
                placeHolder="Email address"
                style={styles.input}
                errorText={errorText.email}
                onChangeText={email => {
                  setUserInfo({ ...userInfo, email: email })
                  setErrorText({ ...errorText, email: '' })
                }}
              />
              <Input
                testID="password-input"
                type={InputType.password}
                title="Password"
                placeHolder="Password 6+ characters"
                style={styles.input}
                errorText={errorText.password}
                onChangeText={password => {
                  setUserInfo({ ...userInfo, password: password })
                  setErrorText({ ...errorText, password: '' })
                }}
              />
            </View>
            <View style={styles.tosPP}>
              <Text style={[styles.text, styles.textBlack]}>
                Privacy
                <Text style={styles.text}>
                  : Jointly will never share your personal information with anyone.
                </Text>
                <Text
                  testID="privacy-action"
                  style={[styles.text, styles.textPurple]}
                  onPress={() => props.navigation.navigate('Privacy')}
                >
                  {' '}
                  Learn more
                </Text>
              </Text>
              <Text style={[styles.text, styles.textBlack, { marginTop: 10 }]}>
                Safety
                <Text style={styles.text}>
                  : Jointly includes only legal and licensed products from legal and licensed
                  sellers.
                </Text>
                <Text
                  testID="terms-action"
                  style={[styles.text, styles.textPurple]}
                  onPress={() => props.navigation.navigate('Terms')}
                >
                  {' '}
                  Learn more
                </Text>
              </Text>
            </View>
          </ScrollView>
          {/* <BottomGradient> */}
          <Button
            testID="create-account-button"
            style={CommonStyles.button}
            onClick={signUp}
            displayArrow={false}
          >
            CREATE AN ACCOUNT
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
  contentView: {
    flex: 1,
  },
  scrollView: {
    marginHorizontal: 24,
  },
  input: {
    marginTop: 16,
  },
  text: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 12,
    color: '#5E5F72',
    lineHeight: 18,
  },
  textBlack: {
    color: '#12162D',
    fontFamily: 'Quicksand-Bold',
  },
  textPurple: {
    color: '#832EA1',
    fontFamily: 'Quicksand-Bold',
  },
  tosPP: {
    marginVertical: 20,
  },
})

export default SignUpScreen
