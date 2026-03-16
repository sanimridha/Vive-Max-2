import React from 'react'
import { StyleSheet, View, Text } from 'react-native'
import * as Progress from 'react-native-progress'
import { windowWidth } from 'app/constants/Layout'

const LearnImpactSideEffectCell = props => {
  const { index, name, ratio, total_reports } = props
  const reportNum = total_reports > 0 ? ` (${total_reports})` : ''

  return (
    <View style={styles.content}>
      <View style={styles.textContainer}>
        <Text
          style={[styles.name, index == 0 && { fontFamily: 'MaisonNeue-Bold' }]}
          testID="report-number"
        >
          {name.replace(/[\r\n]/g, '')}
          {reportNum}
        </Text>
        <Text
          style={[styles.number, index == 0 && { fontFamily: 'MaisonNeue-Bold', color: '#12162D' }]}
        >
          {(ratio * 100).toFixed(1)}%
        </Text>
      </View>
      <Progress.Bar
        progress={ratio / 1}
        width={windowWidth - 40 * 2}
        height={8}
        color={'#832EA1'}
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
    backgroundColor: 'white',
  },
})

export default LearnImpactSideEffectCell
