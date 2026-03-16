import React, { useContext } from 'react'
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native'
import { isAbovePhoneX, isBigStressText, windowWidth } from '../constants/Layout'
import { QuestionIcon } from 'app/assets/Svg'
import { NavigationContext } from '@react-navigation/native'

const CircleCardView = props => {
  const { icon, focused, onPress, type, value, question } = props
  const Icon = icon
  const isSpecial = value == 'Other Concentrates'
  const navigation = useContext(NavigationContext)

  return (
    <TouchableOpacity
      style={[styles.container, focused && styles.focusedContainer, !icon && { height: 50 }]}
      onPress={() => onPress(type)}
    >
      {icon && (
        <View style={styles.icon}>
          <Icon fill={focused ? '#832ea1' : '#12162d'} />
        </View>
      )}
      <View style={[styles.labelContainer, isSpecial && { paddingHorizontal: 0 }]}>
        <View style={{ flexDirection: 'row' }}>
          <Text
            style={[
              styles.label,
              isBigStressText(value) && styles.bigStressText,
              focused && styles.focusedLabel,
            ]}
          >
            {isSpecial ? 'Other' : value}
          </Text>
          {question && (
            <TouchableOpacity
              style={styles.questionIcon}
              onPress={() => {
                navigation.navigate('CommonInfoDetail', { title: value })
              }}
            >
              <QuestionIcon />
            </TouchableOpacity>
          )}
        </View>
        {isSpecial && (
          <Text style={[styles.label, focused && styles.focusedLabel]}>{'Concentrates'}</Text>
        )}
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  bigStressText: {
    fontSize: windowWidth * 0.029,
  },
  container: {
    width: (windowWidth - 76) / 3,
    height: (windowWidth - 76) / 3,
    overflow: 'hidden',
    marginTop: 12,
    marginHorizontal: 7,
    backgroundColor: '#FFFFFF',
    shadowOpacity: 1,
    shadowColor: 'rgba(174, 192, 214, 0.0851)',
    shadowRadius: 19,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (windowWidth - 76) / 6,
    paddingVertical: 10,
    paddingHorizontal: 2,
  },
  focusedContainer: {
    backgroundColor: 'rgba(131, 46, 161, 0.1)',
  },
  icon: {
    height: (windowWidth - 76) / 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelContainer: {
    height: ((windowWidth - 76) * 2) / 15,
    paddingHorizontal: 5,
    alignItems: 'center',
  },
  label: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: isAbovePhoneX ? 10 : windowWidth * 0.027,
    lineHeight: 16,
    textAlign: 'center',
    color: '#5E5F71',
  },
  focusedLabel: {
    color: '#832EA1',
  },
  questionIcon: {
    marginLeft: 3,
    justifyContent: 'center',
  },
})

export default CircleCardView
