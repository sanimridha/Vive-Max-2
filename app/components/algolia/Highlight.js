import React from 'react'
import { Text } from 'react-native'
import { connectHighlight } from 'react-instantsearch-native'

const Highlight = props => {
  const { attribute, hit, highlight, style, numberOfLines = 1 } = props
  const highlights = highlight({
    highlightProperty: '_highlightResult',
    attribute,
    hit,
  })

  return (
    <Text numberOfLines={numberOfLines} ellipsizeMode={'tail'}>
      {highlights.map(({ value, isHighlighted }, index) => {
        const bgStyle = {
          backgroundColor: isHighlighted ? 'rgba(198, 38, 225, 0.4)' : 'transparent',
        }

        return (
          <Text key={index} style={[bgStyle, style]}>
            {value}
          </Text>
        )
      })}
    </Text>
  )
}

export default connectHighlight(Highlight)
