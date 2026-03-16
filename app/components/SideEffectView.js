import React from 'react'
import { View, StyleSheet, Text } from 'react-native'
import * as Progress from 'react-native-progress'
import { sideEffectIcon } from 'app/constants/Data'

const SideEffectView = props => {
  const percent = (props.ratio * 100).toFixed(0)
  const Icon = sideEffectIcon(props.type)

  return (
    <View style={styles.container}>
      <Progress.Circle
        animated={false}
        size={64}
        progress={props.ratio}
        thickness={3}
        indeterminate={false}
        color={'#8BD852'}
        unfilledColor={'#D4DCE7'}
        borderWidth={0}
      />
      <View style={styles.icon}>
        <Icon />
      </View>
      <Text numberOfLines={1} style={styles.name}>
        {props.name}
      </Text>
      <Text style={styles.progress}>{percent}%</Text>
    </View>
  )
}

export default SideEffectView

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    paddingTop: 12,
    paddingBottom: 16,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  icon: {
    position: 'absolute',
    top: 12,
    left: 0,
    right: 0,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  name: {
    fontSize: 14,
    marginTop: 15,
    lineHeight: 20,
    fontFamily: 'MaisonNeue-Book',
    color: '#5E5F72',
  },
  progress: {
    fontSize: 18,
    lineHeight: 20,
    fontFamily: 'MaisonNeue-Bold',
    color: '#12162D',
    marginTop: 5,
    letterSpacing: -0.016,
  },
})
