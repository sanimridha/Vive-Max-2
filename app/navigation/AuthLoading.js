import React, { useEffect } from 'react'
import { View, StyleSheet, Image } from 'react-native'
import { onboardingAction } from 'app/utils/Router'
import SplashIcon from 'app/assets/images/splash-logo.png'

const AuthLoading = props => {
  const { navigation } = props

  useEffect(() => {
    const listener = navigation.addListener('focus', () => {
      init()
    })

    return listener
  }, [navigation])

  const init = async () => {
    await onboardingAction(navigation)
  }

  const render = () => {
    return (
      <View style={styles.baseView}>
        <Image source={SplashIcon} style={styles.logo} />
      </View>
    )
  }

  return render()
}

const styles = StyleSheet.create({
  baseView: {
    backgroundColor: '#832EA1',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '65%',
    resizeMode: 'contain',
  },
})

export default AuthLoading
