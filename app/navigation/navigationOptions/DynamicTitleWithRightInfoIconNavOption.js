import React from 'react'
import { useRoute } from '@react-navigation/native'
import DeviceInfo from 'react-native-device-info'
import BackButton from 'app/components/BackButton'

const DynamicTitleWithRightInfoIconNavOption = () => {
  const { params } = useRoute()

  return {
    title: params ? params['title'] : '',
    headerBackTitle: '',
    headerTintColor: '#12162D',
    headerStyle: {
      backgroundColor: 'white',
      marginTop: DeviceInfo.hasNotch() ? 15 : 0,
    },
    headerTitleStyle: {
      fontFamily: 'Quicksand-Bold',
      fontWeight: undefined,
      fontSize: 16,
      lineHeight: 27,
    },
    headerBackImage: <BackButton />,
    gesturesEnabled: false,
  }
}

export default DynamicTitleWithRightInfoIconNavOption
