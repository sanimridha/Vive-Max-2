import React from 'react'
import LinearGradient from 'react-native-linear-gradient'

const BottomGradient = props => {
  const render = () => {
    return (
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.35 }}
        colors={['#FFFFFF00', '#F3F5F9', '#F3F5F9']}
      >
        {props.children}
      </LinearGradient>
    )
  }

  return render()
}

export default BottomGradient
