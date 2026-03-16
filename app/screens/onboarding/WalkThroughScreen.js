import React, { useState, useEffect } from 'react'
import { View, StyleSheet, ScrollView, Text, Animated, Easing } from 'react-native'
import { LogoIcon } from 'app/assets/Svg'
import Button from 'app/components/Button'
import LabelButton from 'app/components/LabelButton'
import { windowWidth, windowHeight, isAbovePhoneX } from 'app/constants/Layout'
import LottieView from 'lottie-react-native'
import SwiperLottie from 'app/assets/lottie/swiper.json'
import { setWalkThrough } from 'app/utils/Storage'
import { MixpanelInstance } from '../../../Analytics'

const OnboardingSwiper = props => {
  const { title, subTitle } = props

  const render = () => {
    return (
      <View style={styles.swiperPage}>
        <View style={{ height: '75%' }} />
        <Text
          style={[
            styles.text,
            {
              marginTop: 20,
              fontFamily: 'Quicksand-Bold',
              fontSize: 18,
              color: '#12162D',
            },
          ]}
        >
          {title}
        </Text>
        <Text style={[styles.text, { marginTop: 6 }]}>{subTitle}</Text>
      </View>
    )
  }

  return render()
}

const mixpanel = MixpanelInstance
const lottieProgress = [0.25, 0.625, 1]

const WalkThroughScreen = props => {
  const [pageIndex, setPageIndex] = useState(0)
  const [progress] = useState(new Animated.Value(0))

  const checkPage = event => {
    const pageWidth = event.nativeEvent.layoutMeasurement.width
    const currentX = event.nativeEvent.contentOffset.x
    const currentIndex = Math.floor(currentX / pageWidth)

    if (currentIndex !== pageIndex) {
      setPageIndex(currentIndex)
    }
  }

  useEffect(() => {
    Animated.timing(progress, {
      toValue: lottieProgress[pageIndex],
      duration: pageIndex === 0 ? 1000 : 1500,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start()
    mixpanel.track('intro_screen_' + (pageIndex + 1))
  }, [pageIndex])

  const skip = () => {
    mixpanel.track('IntroScreenSkip', {
      introscreen: pageIndex + 1,
    })
    props.navigation.navigate('Main')
  }

  const onPress = async () => {
    mixpanel.track('GetStarted', { introscreen: pageIndex + 1 })
    await setWalkThrough()
    props.navigation.navigate('Onboard')
  }

  const renderScrollView = () => {
    return (
      <ScrollView
        style={[styles.swiper, { position: 'absolute', height: '75%' }]}
        horizontal={true}
        pagingEnabled={true}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={checkPage}
      >
        <OnboardingSwiper
          title={'Unlock a new level of wellbeing'}
          subTitle={'Unlock your full potential through purposeful cannabis consumption.'}
        />
        <OnboardingSwiper
          title={'Track Your Results'}
          subTitle={'Find your best products based on your unique goals.'}
        />
        <OnboardingSwiper
          title={'Discover More'}
          subTitle={
            "Harness the power of the community's unbiased experience-specific product ratings."
          }
        />
      </ScrollView>
    )
  }

  const renderPageControl = () => {
    return (
      <View style={[styles.dotView, { position: 'absolute', top: '75%' }]}>
        <View style={[styles.dot, pageIndex === 0 && styles.dotCurrent]} />
        <View style={[styles.dot, pageIndex === 1 && styles.dotCurrent, { marginLeft: 8 }]} />
        <View style={[styles.dot, pageIndex === 2 && styles.dotCurrent, { marginLeft: 8 }]} />
      </View>
    )
  }

  const render = () => {
    return (
      <View style={styles.baseView}>
        <View style={styles.logo}>
          <LogoIcon />
          <LottieView
            style={{ width: '90%' }}
            source={SwiperLottie}
            autoPlay={false}
            loop={false}
            progress={progress}
          />
        </View>
        {renderScrollView()}
        {renderPageControl()}
        <Button
          testID="get-started-button"
          style={styles.startButton}
          displayBorder={true}
          displayArrow={false}
          onClick={onPress}
        >
          {'GET STARTED'}
        </Button>
        {/* <LabelButton style={styles.labelButton} onClick={skip} testID="skip-button">
          SKIP
        </LabelButton> */}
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
    flex: 1,
    alignItems: 'center',
  },
  swiper: {
    marginTop: 10,
    flexGrow: 0.02,
  },
  swiperPage: {
    width: windowWidth - 24 * 2,
    alignItems: 'center',
  },
  dotView: {
    flexDirection: 'row',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#832EA1',
    opacity: 0.3,
  },
  dotCurrent: {
    opacity: 1,
  },
  text: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: windowWidth * 0.04,
    color: '#5E5F72',
    lineHeight: 22,
    textAlign: 'center',
  },
  startButton: {
    marginTop: 8,
    width: '100%',
    marginBottom: isAbovePhoneX ? windowHeight * 0.048 : windowHeight * 0.04,
  },
  labelButton: {
    width: 'auto',
    marginTop: 10,
    marginBottom: isAbovePhoneX ? windowHeight * 0.048 : windowHeight * 0.018,
  },
})

export default WalkThroughScreen
