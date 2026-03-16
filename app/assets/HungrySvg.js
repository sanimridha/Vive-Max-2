import React from 'react'
import Svg, { G, Path, Rect, Circle } from 'react-native-svg'

export const HungryLevel_1 = () => {
  return (
    <Svg width="160" height="230">
      <G>
        <Circle stroke="none" fill="rgb(229, 230, 233)" cx="80" cy="112" r="80" />
        <Rect stroke="none" fill="rgb(229, 230, 233)" x="72" y="0" width="16" height="44" />
        <Rect stroke="none" fill="rgb(229, 230, 233)" x="72" y="186" width="16" height="44" />
      </G>
    </Svg>
  )
}

export const HungryLevel_2 = () => {
  return (
    <Svg width="160" height="230">
      <G>
        <Circle stroke="none" fill="rgb(229, 230, 233)" cx="80" cy="112" r="80" />
        <Path
          fillRule="evenodd"
          stroke="none"
          fill="rgb(233, 135, 80)"
          d="M 18,112 C 18,146.24 45.76,174 80,174 114.24,174 142,146.24 142,112 L 18,112 Z M 18,112"
        />
        <Rect stroke="none" fill="rgb(229, 230, 233)" x="72" y="0" width="16" height="44" />
        <Rect stroke="none" fill="rgb(229, 230, 233)" x="72" y="186" width="16" height="44" />
      </G>
    </Svg>
  )
}

export const HungryLevel_3 = () => {
  return (
    <Svg width="160" height="230">
      <G>
        <Circle stroke="none" fill="rgb(229, 230, 233)" cx="80" cy="112" r="80" />
        <Circle stroke="none" fill="rgb(233, 135, 80)" cx="80" cy="112" r="62" />
        <Rect stroke="none" fill="rgb(229, 230, 233)" x="72" y="0" width="16" height="44" />
        <Rect stroke="none" fill="rgb(229, 230, 233)" x="72" y="186" width="16" height="44" />
      </G>
    </Svg>
  )
}
