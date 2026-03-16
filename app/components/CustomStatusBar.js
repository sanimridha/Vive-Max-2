import React, { useContext } from 'react'
import { View, StatusBar, StyleSheet, SafeAreaView, Platform } from 'react-native'
import { Context } from 'app/contexts/Context'
import { getStatusBarHeight } from 'react-native-status-bar-height'

const CustomStatusBar = props => {
  const { util } = useContext(Context)
  const { backgroundColor } = util
  const barStyle = ['#7f2794'].includes(backgroundColor) ? 'light-content' : 'dark-content'

  if (Platform.OS === 'ios') {
    return (
      <View style={[styles.statusBar, { backgroundColor: backgroundColor }]}>
        <SafeAreaView>
          <StatusBar backgroundColor={backgroundColor} barStyle={barStyle} {...props} />
        </SafeAreaView>
      </View>
    )
  } else {
    return <StatusBar backgroundColor={backgroundColor} barStyle={barStyle} {...props} />
  }
}

export default CustomStatusBar

const STATUSBAR_HEIGHT = Platform.OS === 'android' ? StatusBar.currentHeight : getStatusBarHeight()

const styles = StyleSheet.create({
  statusBar: {
    height: STATUSBAR_HEIGHT,
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    zIndex: 10,
  },
})
