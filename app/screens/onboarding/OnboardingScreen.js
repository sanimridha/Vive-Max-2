import React, { useState, useEffect, useContext } from 'react'
import { View, StyleSheet, Text, Image, TouchableOpacity } from 'react-native'
import Spinner from 'react-native-loading-spinner-overlay'
import amplify, { Hub, Auth } from 'aws-amplify'
import _ from 'lodash'
import { LogoIcon } from 'app/assets/Svg'
// // import AppleIcon from 'app/assets/images/apple.png'
// // import LabelButton from 'app/components/LabelButton'
import { windowHeight, isSmallDevice } from 'app/constants/Layout'
import { NoneNavigationOptions } from '../../navigation/NavigationOptions'
import { setToken, saveUser, setTimeStampOfLastGetProfile } from 'app/utils/Storage'
import ConfirmModal from 'app/components/ConfirmModal'
import { Context } from 'app/contexts/Context'
import { CloseModalIcon } from 'app/assets/Svg'
import FindCannabisIcon from 'app/assets/images/findCannabis.png'
import Button from 'app/components/Button'
import { MixpanelInstance } from '../../../Analytics'
import { userSocialProvider } from 'app/services/UserApi'

const OnboardingScreen = props => {
  const [visibleModal, setVisibleModal] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const { dispatch } = useContext(Context)

  const { route, navigation } = props
  const fromScreen = route.params !== undefined ? route.params['fromScreen'] : undefined
  const mixpanel = MixpanelInstance

  // const configureAmplify = isSignInWithApple => {
  //   //TODO: production env
  //   amplify.configure({
  //     Auth: {
  //       userPoolId: 'us-west-2_pIRhZHeZB',

  //       userPoolWebClientId: '2p6scvc5honu3d9n0m5pdep1il',

  //       region: 'us-west-2',

  //       oauth: {
  //         domain: 'togethercannabis-staging.auth.us-west-2.amazoncognito.com',
  //         scope: isSignInWithApple
  //           ? ['name', 'email']
  //           : ['phone', 'email', 'profile', 'openid', 'aws.cognito.signin.user.admin'],
  //         redirectSignIn: 'togethercannabis://signin',
  //         redirectSignOut: 'togethercannabis://signout',
  //         responseType: 'code', // or 'token', note that REFRESH token will only be generated when the responseType is code
  //       },
  //     },
  //   })
  // }

  useEffect(() => {
    navigation.setOptions(NoneNavigationOptions)

    const callback = ({ payload: { event } }) => {
      switch (event) {
        case 'signIn':
          setLoading(true)
          goToSignIn()
          break
        default:
          break
      }
    }
    Hub.listen('auth', callback)

    return () => {
      Hub.remove('auth', callback)
    }
  }, [])

  const goToSignIn = async () => {
    const session = await Auth.currentSession()
    const accessToken = _.get(session, 'accessToken.jwtToken')
    if (accessToken) {
      signInWithSocialProvider(accessToken)
    } else {
      setLoading(false)
      setErrorMessage('Something wrong happened, please try again!')
      setVisibleModal(true)
    }
  }

  const signInWithSocialProvider = async accessToken => {
    try {
      const response = await userSocialProvider({
        access_token: accessToken,
      })
      await setToken(response.data.jwt_token)
      dispatch({
        type: 'SET_PROFILE',
        payload: response.data.user,
      })
      await saveUser(response.data.user)
      setTimeStampOfLastGetProfile()
      setLoading(false)
      props.navigation.navigate('Main')
    } catch (error) {
      const errorMessage = _.get(error, 'response.data.message')
      setLoading(false)
      if (errorMessage) {
        setErrorMessage(errorMessage)
        setVisibleModal(true)
      }
    }
  }

  // const signInWithGoogle = async () => {
  //   configureAmplify(false)
  //   await Auth.federatedSignIn({ provider: 'Google' }).catch(e => console.log('error', e))
  // }

  // const signInWithFacebook = async () => {
  //   configureAmplify(false)
  //   await Auth.federatedSignIn({ provider: 'Facebook' }).catch(e => console.log('error', e))
  // }

  // const signInWithApple = async () => {
  //   configureAmplify(true)
  //   await Auth.federatedSignIn({ provider: 'SignInWithApple' }).catch(e => console.log('error', e))
  // }

  const render = () => {
    return (
      <View style={styles.baseView}>
        <View style={styles.logo}>
          <LogoIcon />
        </View>
        <Text style={styles.title}>Be more with cannabis</Text>
        <Image source={FindCannabisIcon} style={styles.findCannabis} />
        <Button
          testID="sign-up-with-email"
          style={styles.signUp}
          displayArrow={false}
          onClick={() => {
            mixpanel.track('SignupStart', { type: 'email' })
            props.navigation.push('Signup')
          }}
        >
          {'SIGN UP WITH EMAIL'}
        </Button>
        <TouchableOpacity
          testID="sign-in-button"
          onPress={() => props.navigation.navigate('Signin')}
        >
          <Text style={[styles.signIn, { marginTop: windowHeight * 0.03 }]}>
            <Text>Already have an account? </Text>
            <Text style={{ fontFamily: 'MaisonNeue-Bold', color: '#832EA1' }}>Sign In</Text>
          </Text>
        </TouchableOpacity>
        <View style={{ paddingHorizontal: 40 }}>
          <Text
            style={[
              styles.terms,
              {
                marginTop: isSmallDevice ? 30 : windowHeight * 0.095,
                textAlign: 'center',
              },
            ]}
          >
            <Text>By signing up, you agree to our </Text>
            <Text
              testID="terms-of-service"
              style={{ fontFamily: 'MaisonNeue-Bold', color: '#832EA1' }}
              onPress={() => props.navigation.navigate('Terms')}
            >
              Terms of Service
            </Text>
            <Text>{' & '}</Text>
            <Text
              testID="privacy-policy"
              style={{ fontFamily: 'MaisonNeue-Bold', color: '#832EA1' }}
              onPress={() => props.navigation.navigate('Privacy')}
            >
              Privacy Policy
            </Text>
          </Text>
        </View>
        <ConfirmModal
          testID="confirm-modal"
          visible={visibleModal}
          actionYes={() => setVisibleModal(false)}
          title={''}
          label={errorMessage}
          positive="OK"
        />
        <Spinner
          testID="loading-spinner"
          overlayColor={'rgba(0, 0, 0, 0.5)'}
          visible={loading}
          textContent={'Sign In...'}
          textStyle={styles.spinnerTextStyle}
        />
        {fromScreen ? (
          <TouchableOpacity
            testID="close-modal-icon"
            style={styles.close}
            onPress={() => {
              props.navigation.navigate('Main')
            }}
          >
            <CloseModalIcon />
          </TouchableOpacity>
        ) : (
          <View />
        )}
      </View>
    )
  }

  return render()
}

const styles = StyleSheet.create({
  baseView: {
    backgroundColor: '#F3F5F9',
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logo: {
    marginTop: windowHeight * 0.1,
    alignItems: 'center',
  },
  title: {
    marginTop: windowHeight * 0.025,
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    color: '#12162D',
  },
  appleButton: {
    marginTop: 8,
    borderRadius: 5,
    backgroundColor: 'black',
  },
  facebookButton: {
    marginTop: windowHeight * 0.14,
    backgroundColor: '#405389',
    borderRadius: 5,
  },
  googleButton: {
    marginTop: 8,
    backgroundColor: '#DE4B39',
    borderRadius: 5,
  },
  or: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 13,
    color: 'black',
    opacity: 0.3,
  },
  signIn: {
    fontSize: 14,
    fontFamily: 'MaisonNeue-Book',
    color: '#5E5F72',
  },
  terms: {
    fontSize: 12,
    fontFamily: 'MaisonNeue-Book',
    color: '#5E5F72',
    lineHeight: 18,
  },
  spinnerTextStyle: {
    color: 'white',
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 16,
  },
  close: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 44,
    right: 6,
  },
  findCannabis: {
    resizeMode: 'contain',
    marginTop: windowHeight * 0.065,
    marginBottom: windowHeight * 0.065,
  },
  signUp: {
    width: '100%',
  },
})

export default OnboardingScreen
