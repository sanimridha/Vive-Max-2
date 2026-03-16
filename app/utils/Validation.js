import { removeToken, removeUser } from 'app/utils/Storage'
import { Alert } from 'react-native'
import { setInCompleteYourProfileFlow } from 'app/utils/Storage'
import { MixpanelInstance } from '../../Analytics'

export const isBanned = async (response, props, dispatch) => {
  if (!response) {
    return false
  }
  const status = response.data.status

  if (status == 418) {
    await removeUser()
    await removeToken(props)
    setInCompleteYourProfileFlow('false')
    MixpanelInstance.reset()
    dispatch({
      type: 'LOGOUT',
    })
    Alert.alert(
      'Your account was banned',
      'Please contact hello@jointlybetter.com for any assistance.',
      [
        {
          text: 'OK',
          onPress: () => {},
        },
      ],
      { cancelable: false },
    )

    return true
  } else {
    return false
  }
}
