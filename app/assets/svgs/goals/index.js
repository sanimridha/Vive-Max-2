import React from 'react'
import RelaxIcon from './relax'
import ActiveRelaxIcon from './activeRelax'
import RelieveIcon from './relieve'
import ActiveRelieveIcon from './activeRelieve'
import EnergizeIcon from './energize'
import ActiveEnergizeIcon from './activeEnergize'
import SleepIcon from './sleep'
import ActiveSleepIcon from './activeSleep'
import EaseIcon from './ease'
import ActiveEaseIcon from './activeEase'
import RecoverIcon from './recover'
import ActiveRecoverIcon from './activeRecover'
import EnjoyIcon from './enjoy'
import ActiveEnjoyIcon from './activeEnjoy'
import FocusIcon from './focus'
import ActiveFocusIcon from './activeFocus'
import SimulateIcon from './simulate'
import ActiveSimulateIcon from './activeSimulate'
import ReplaceIcon from './replace'
import ActiveReplaceIcon from './activeReplace'
import EnhanceIcon from './enhance'
import ActiveEnhanceIcon from './activeEnhance'
import OtherIcon from './other'
import ActiveOtherIcon from './activeOther'

const activeColorHex = '#832ea1'

function isActive(fillColor) {
  if (fillColor === activeColorHex) {
    return true
  }

  return false
}

export const RelaxAndRefreshIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveRelaxIcon scale={props.scale} />
  }

  return <RelaxIcon scale={props.scale} fill={props.fill} />
}

export const RelieveEverydayStressIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveRelieveIcon scale={props.scale} />
  }

  return <RelieveIcon scale={props.scale} fill={props.fill} />
}

export const EnergizeAndUpliftIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveEnergizeIcon scale={props.scale} />
  }

  return <EnergizeIcon scale={props.scale} fill={props.fill} />
}

export const ImproveSleepIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveSleepIcon scale={props.scale} />
  }

  return <SleepIcon scale={props.scale} fill={props.fill} />
}

export const EaseEverydayPainIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveEaseIcon scale={props.scale} />
  }

  return <EaseIcon scale={props.scale} fill={props.fill} />
}

export const RecoverFromExerciseIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveRecoverIcon scale={props.scale} />
  }

  return <RecoverIcon scale={props.scale} fill={props.fill} />
}

export const EnjoySocialExercisesIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveEnjoyIcon scale={props.scale} />
  }

  return <EnjoyIcon scale={props.scale} fill={props.fill} />
}

export const FocusAndCreateIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveFocusIcon scale={props.scale} />
  }

  return <FocusIcon scale={props.scale} fill={props.fill} />
}

export const SimulateYourAppetiteIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveSimulateIcon scale={props.scale} />
  }

  return <SimulateIcon scale={props.scale} fill={props.fill} />
}

export const ReplaceOtherSubstancesIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveReplaceIcon scale={props.scale} />
  }

  return <ReplaceIcon scale={props.scale} fill={props.fill} />
}

export const EnhanceIntimacyIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveEnhanceIcon scale={props.scale} />
  }

  return <EnhanceIcon scale={props.scale} fill={props.fill} />
}

export const OthersIcon = props => {
  if (isActive(props.fill)) {
    return <ActiveOtherIcon scale={props.scale} />
  }

  return <OtherIcon scale={props.scale} fill={props.fill} />
}
