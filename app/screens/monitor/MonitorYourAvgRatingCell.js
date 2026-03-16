import React from 'react'
import { StyleSheet, View, Text } from 'react-native'
import * as Progress from 'react-native-progress'
import { windowWidth } from 'app/constants/Layout'

const MonitorYourAvgRatingCell = props => {
  const { avg_score, ratings, name } = props

  return (
    <View style={styles.content}>
      <View style={styles.textContainer}>
        <Text style={styles.name}>
          {name} ({ratings})
        </Text>
        <Text style={styles.number}>{avg_score.toFixed(1)}</Text>
      </View>
      <Progress.Bar
        progress={avg_score / 10}
        width={windowWidth - 40 * 2}
        height={8}
        color={'#8BD852'}
        unfilledColor={'rgba(18, 22, 45, 0.1)'}
        borderWidth={0}
        borderRadius={4}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  name: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 12,
    color: '#5E5F71',
    lineHeight: 20,
    marginBottom: 2,
  },
  number: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#12162D',
    lineHeight: 20,
  },
  textContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    paddingTop: 16,
  },
})

export default MonitorYourAvgRatingCell
