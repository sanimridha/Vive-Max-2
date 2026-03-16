import React from 'react'
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import { MixpanelInstance } from '../../Analytics'

const mixpanel = MixpanelInstance

const RemindLabel = props => {
  const { navigation, color, title, label } = props

  const labelStr = label || 'Why are we asking?'

  const onPress = () => {
    mixpanel.track('SubmitReport_WhyAsking', { source: title })
    navigation.navigate('WhyAreYouAsking', { title: title, navTitle: labelStr })
  }

  return (
    <View>
      <TouchableOpacity onPress={() => onPress()}>
        <Text style={[styles.label, { color: color || '#832EA1' }]}>{labelStr}</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  label: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 14,
    textAlign: 'center',
    paddingTop: 20,
    backgroundColor: 'transparent',
  },
})

export default RemindLabel
