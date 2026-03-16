import { getToken, checkAgeConfirm, checkWalkThrough } from 'app/utils/Storage'
import { checkLocation } from 'app/utils/Location'
import { checkNotification } from 'app/utils/Notification'
import { RESULTS } from 'react-native-permissions'

export const onboardingAction = async navigation => {
  const token = await getToken()

  if (token) {
    navigation.navigate('Main')
  } else {
    const ageConfirm = await checkAgeConfirm()

    if (ageConfirm == true) {
      const locationResult = await checkLocation()

      if (locationResult == RESULTS.GRANTED) {
        const notificationResult = await checkNotification()

        if (notificationResult.status == RESULTS.GRANTED) {
          const walkThrough = await checkWalkThrough()

          if (walkThrough) {
            navigation.navigate('Onboard')
          } else {
            navigation.navigate('WalkThrough')
          }
        } else {
          navigation.navigate('Permission', { screen: 'Notification' })
        }
      } else {
        navigation.navigate('Permission')
      }
    } else {
      navigation.navigate('Age')
    }
  }
}
