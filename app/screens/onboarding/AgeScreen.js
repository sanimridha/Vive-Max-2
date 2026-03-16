import React, { useState } from 'react'
import { View, StyleSheet, Text, Image } from 'react-native'
import { LogoIcon } from '../../assets/Svg'
import { windowHeight, isAbovePhoneX } from '../../constants/Layout'
import OnboardingAge from '../../assets/images/onboarding-age.png'
import Button from '../../components/Button'
import LabelButton from '../../components/LabelButton'
import ConfirmModal from '../../components/ConfirmModal'
import { onboardingAction } from 'app/utils/Router'
import { setAgeConfirm } from 'app/utils/Storage'
import RNExitApp from 'react-native-exit-app'
import { MixpanelInstance } from '../../../Analytics'

const AgeScreen = props => {
  const [visiableModal, setVisiableModal] = useState(false)
  const mixpanel = MixpanelInstance

  const agree = async () => {
    await setAgeConfirm()
    await onboardingAction(props.navigation)
    mixpanel.track('Above21', { result: 'agree' })
  }

  const decline = () => {
    setVisiableModal(true)
    mixpanel.track('Above21', { result: 'decline' })
  }

  const actionYes = () => {
    setVisiableModal(false)
  }

  const actionNo = () => {
    setVisiableModal(false)
    RNExitApp.exitApp()
  }

  const render = () => {
    return (
      <View style={styles.baseView}>
        <View style={styles.logo}>
          <LogoIcon />
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.iconView}>
            <Image style={styles.icon} source={OnboardingAge} />
          </View>
          <Text
            style={[
              styles.text,
              styles.titleText,
              styles.textBold,
              { color: '#12162D', marginTop: windowHeight * 0.037 },
            ]}
          >
            Are you 21 or older?
          </Text>
        </View>
        <Text style={[styles.text, styles.tosText, { marginTop: 24 }]}>
          I confirm that I am 21 or over and that I agree to the Jointly{' '}
          <Text
            testID="terms-of-service"
            style={[styles.textBold, styles.textPurple]}
            onPress={() => props.navigation.navigate('Terms')}
          >
            Terms of Service
          </Text>{' '}
          {'&'}{' '}
          <Text
            testID="privacy-policy"
            style={[styles.textBold, styles.textPurple]}
            onPress={() => props.navigation.navigate('Privacy')}
          >
            Privacy Policy
          </Text>
          .
        </Text>
        <Button
          testID="agree-button"
          style={styles.buttonAgree}
          displayArrow={false}
          onClick={agree}
        >
          I AGREE
        </Button>
        <LabelButton testID="decline-button" style={styles.buttonDecline} onClick={decline}>
          I DECLINE
        </LabelButton>
        <ConfirmModal
          testID="confirmation-modal"
          visible={visiableModal}
          actionYes={actionYes}
          actionNo={actionNo}
          title="Jointly"
          label="In order to use this app you must be 21 years old or older."
          positive="CONTINUE"
          negative="EXIT APP"
        />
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
    marginTop: windowHeight * 0.09,
  },
  iconView: {
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: windowHeight * 0.12,
  },
  icon: {
    width: windowHeight * 0.19,
    height: windowHeight * 0.19,
    resizeMode: 'contain',
  },
  text: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 16,
    color: '#5E5F72',
    lineHeight: 22,
    textAlign: 'center',
  },
  textBold: {
    fontFamily: 'Quicksand-Bold',
  },
  textPurple: {
    color: '#832EA1',
  },
  titleText: {
    fontSize: 18,
    lineHeight: 28,
  },
  tosText: {
    fontSize: 12,
    lineHeight: 18,
  },
  buttonAgree: {
    width: '100%',
    marginTop: 15,
  },
  buttonDecline: {
    marginTop: 10,
    marginBottom: isAbovePhoneX ? windowHeight * 0.048 : windowHeight * 0.018,
  },
})

export default AgeScreen
