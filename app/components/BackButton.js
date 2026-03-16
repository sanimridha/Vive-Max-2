import React from 'react'
import { View } from 'react-native'
import { NavigatorBackIcon } from '../assets/Svg'

const BackButton = props => {
  const { tintColor } = props

  return (
    <View style={{ paddingHorizontal: 18, paddingVertical: 10 }}>
      <NavigatorBackIcon tintColor={tintColor} />
    </View>
  )
}

export default BackButton
