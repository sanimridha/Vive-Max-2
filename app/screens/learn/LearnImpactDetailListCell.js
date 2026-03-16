import React from 'react'
import { StyleSheet, View, Text } from 'react-native'
import * as Progress from 'react-native-progress'
import { windowWidth } from 'app/constants/Layout'
import { scoreColor } from 'app/constants/Data'

const LearnImpactDetailListCell = props => {
  const reports = props.reports > 0 ? ' (' + props.reports + ')' : ''
  const { index } = props

  return (
    <View style={styles.content}>
      <View style={styles.textContainer}>
        <Text
          style={[styles.name, index == 0 && { fontFamily: 'MaisonNeue-Bold' }]}
          testID={`impact-details-cell ${index}`}
        >
          {props.name.replace(/[\r\n]/g, '')}
          {reports}
        </Text>
        <Text
          style={[styles.number, index == 0 && { fontFamily: 'MaisonNeue-Bold', color: '#12162D' }]}
        >
          {props?.score ? Math.round((props.score + Number.EPSILON) * 10) / 10 : 0}
        </Text>
      </View>
      <Progress.Bar
        progress={props.score / 10}
        width={windowWidth - 40 * 2}
        height={8}
        color={scoreColor[Math.ceil(props.score) - 1]}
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
    marginTop: 16,
    marginBottom: 2,
  },
  number: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#12162D',
    lineHeight: 20,
    marginTop: 16,
  },
  textContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
})

export default LearnImpactDetailListCell
