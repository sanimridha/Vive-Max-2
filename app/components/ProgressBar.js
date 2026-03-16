import React from 'react'
import * as Progress from 'react-native-progress'
import { windowWidth } from '../constants/Layout'

const ProgressBar = props => {
  return (
    <Progress.Bar
      progress={props.progress}
      width={windowWidth}
      height={4}
      color={'#8BD852'}
      borderWidth={0}
      borderRadius={0}
    />
  )
}

export default ProgressBar
