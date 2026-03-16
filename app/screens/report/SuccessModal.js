import React, { useEffect } from 'react'
import {
  View,
  StyleSheet,
  Text,
  Modal,
  ImageBackground,
  Image,
  Animated,
  Easing,
  TouchableOpacity,
} from 'react-native'
import { windowWidth } from '../../constants/Layout'
import { CloseModalIcon, ReportSuccessSlogan } from '../../assets/Svg'
import SuccessBgLevel1 from '../../assets/images/success-bg-level1.png'
import SuccessBgLevel2 from '../../assets/images/success-bg-level2.png'
import SuccessBgLevel3 from '../../assets/images/success-bg-level3.png'
import SuccessBgLevel4 from '../../assets/images/success-bg-level4.png'
import SuccessBgLevel5 from '../../assets/images/success-bg-level5.png'
import SuccessLogoLevel1 from '../../assets/images/success-logo-level1.png'
import SuccessLogoLevel2 from '../../assets/images/success-logo-level2.png'
import SuccessLogoLevel3 from '../../assets/images/success-logo-level3.png'
import SuccessLogoLevel4 from '../../assets/images/success-logo-level4.png'
import SuccessLogoLevel5 from '../../assets/images/success-logo-level5.png'

const Level = [
  {
    light: 'rgb(188, 110, 90)',
    dark: 'rgb(124, 74, 67)',
    background: SuccessBgLevel1,
    logo: SuccessLogoLevel1,
    slogan: 'Bronze',
  },
  {
    light: 'rgb(162, 162, 162)',
    dark: 'rgb(87, 87, 87)',
    background: SuccessBgLevel2,
    logo: SuccessLogoLevel2,
    slogan: 'Silver',
  },
  {
    light: 'rgb(230, 185, 12)',
    dark: 'rgb(206, 148, 32)',
    background: SuccessBgLevel3,
    logo: SuccessLogoLevel3,
    slogan: 'Gold',
  },
  {
    light: 'rgb(132, 155, 196)',
    dark: 'rgb(67, 92, 134)',
    background: SuccessBgLevel4,
    logo: SuccessLogoLevel4,
    slogan: 'Platinum',
  },
  {
    light: 'rgb(67, 110, 159)',
    dark: 'rgb(25, 72, 126)',
    background: SuccessBgLevel5,
    logo: SuccessLogoLevel5,
    slogan: 'Diamond',
  },
]

const SuccessModal = props => {
  this.animatedValue = new Animated.Value(1)

  useEffect(() => {
    setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(this.animatedValue, {
            toValue: 1.2,
            duration: 500,
            easing: Easing.ease,
          }),
          Animated.timing(this.animatedValue, {
            toValue: 1,
            duration: 500,
            easing: Easing.ease,
          }),
        ]),
      ).start()
    }, 300)
  }, [])

  const onClose = () => {
    props.onClose()
  }

  const matchLevel = () => {
    const sum = props.reportNum
    if (sum == 1) {
      return 0
    } else if (sum == 5) {
      return 1
    } else if (sum == 20) {
      return 2
    } else if (sum == 50) {
      return 3
    } else if (sum == 100) {
      return 4
    } else {
      return 0
    }
  }

  const isValide = () => {
    const sum = props.reportNum

    return sum == 1 || sum == 5 || sum == 20 || sum == 50 || sum == 100
  }

  const renderReportCount = () => {
    if (props.reportNum == 1) {
      return '1st'
    } else {
      return props.reportNum + 'th'
    }
  }

  const renderSubTitle = () => {
    const reportNum = props.reportNum
    if (reportNum == 1 || reportNum == 5) {
      return 'Every new report you create helps improve your cannabis wellness results.'
    } else {
      return "You're a cannabis wellness expert! Keep submitting reports to keep improving your experiences."
    }
  }

  return (
    <Modal visible={props.visible} animationType="fade" transparent={true}>
      <View style={styles.modalContainer}>
        <ImageBackground
          resizeMode="cover"
          imageStyle={{ borderRadius: 10 }}
          source={Level[matchLevel()].background}
          style={styles.bg}
        >
          <View style={styles.closeContainer}>
            <TouchableOpacity style={styles.close} onPress={onClose}>
              <CloseModalIcon />
            </TouchableOpacity>
          </View>
          <Animated.View
            style={{
              transform: [
                {
                  scaleX: this.animatedValue.interpolate({
                    inputRange: [1, 1.2],
                    outputRange: [1, 1.2],
                  }),
                },
                {
                  scaleY: this.animatedValue.interpolate({
                    inputRange: [1, 1.2],
                    outputRange: [1, 1.2],
                  }),
                },
              ],
            }}
          >
            {isValide() && <Image source={Level[matchLevel()].logo} style={styles.logo} />}
          </Animated.View>
          <Text style={styles.congratulations}>
            {'Congratulations for\nsubmitting your'} {renderReportCount()} report!
          </Text>

          <Text style={styles.subTitle}>{renderSubTitle()}</Text>

          <View style={{ alignSelf: 'center' }}>
            {isValide() && (
              <ReportSuccessSlogan
                light={Level[matchLevel()].light}
                dark={Level[matchLevel()].dark}
              />
            )}
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Text style={styles.sloganContainer}>
                Your Jointly rank is <Text style={styles.slogan}>{props.rank}</Text>
              </Text>
            </View>
          </View>
          <Text style={styles.label}>
            {'The more reports you submit,\nthe higher your rank will be.'}
          </Text>
        </ImageBackground>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0000007F',
    flex: 1,
    borderRadius: 10,
  },
  bg: {
    marginHorizontal: 6,
    borderRadius: 10,
    width: windowWidth * 0.88,
  },
  logo: {
    height: 160,
    width: 160,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  closeContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  close: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  congratulations: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    color: '#12162D',
    textAlign: 'center',
    marginHorizontal: 20,
    marginTop: 30,
  },
  label: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
    marginTop: 20,
  },
  sloganContainer: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: 'white',
    marginTop: -33,
    textAlign: 'center',
  },
  slogan: {
    fontFamily: 'Quicksand-Bold',
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 13,
    color: '#5E5F72',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
  },
})

export default SuccessModal
