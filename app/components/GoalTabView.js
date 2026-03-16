import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import { goalShortName, goalIcon } from 'app/constants/Data'
import _ from 'lodash'

const GoalTabView = props => {
  const { goalTab, goalSelction, onSelect } = props

  return (
    <View style={styles.goalTabView}>
      {_.map(goalTab, item => {
        const Icon = goalIcon(item.name)
        const isSelected = item.value == goalSelction

        return (
          <TouchableOpacity
            style={[styles.goalTab, { backgroundColor: isSelected ? '#832EA1' : 'white' }]}
            onPress={() => onSelect(item.value)}
          >
            <Icon scale={0.3} fill={isSelected ? 'white' : '#5E5F71'} />
            <Text style={[styles.goalLabel, { color: isSelected ? 'white' : '#5E5F71' }]}>
              {goalShortName[item.name]}
            </Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  goalTabView: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 6,
    height: 28,
    alignItems: 'center',
  },
  goalLabel: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 12,
    lineHeight: 12,
    marginTop: 2,
    marginLeft: 5,
  },
  goalTab: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    paddingHorizontal: 16,
    height: 28,
  },
  goalIcon: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
})

export default GoalTabView
