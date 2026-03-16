import React, { useState, useRef } from 'react'
import { useOnUnmount } from '../hooks/BasicHooks'
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native'
import * as Progress from 'react-native-progress'
import { RightArrow } from '../assets/Svg'

const BUTTON_HEIGHT = 44

const LabelButton = props => {
  const refUnmount = useRef(false)
  const { displayArrow = false, displayBorder = false } = props
  const [loading, setLoading] = useState(false)
  useOnUnmount(() => {
    refUnmount.current = true
  })

  const click = async () => {
    if (loading) return
    setLoading(true)
    props.onClick && (await props.onClick())
    !refUnmount.current && setLoading(false)
  }

  const renderLoading = () => {
    return <Progress.Circle style={{ alignSelf: 'center' }} size={30} indeterminate={true} />
  }

  const renderText = () => {
    return (
      <View>
        <Text {...props} style={[styles.button, props.textStyle]}>
          {props.children}
        </Text>
      </View>
    )
  }

  const Icon = props.icon

  return (
    <TouchableOpacity
      style={[styles.container, props.style]}
      onPress={click}
      disabled={loading || props.disabled}
    >
      <ImageBackground style={[styles.imageContainer, displayBorder && styles.containerBorder]}>
        {loading ? renderLoading() : renderText()}
      </ImageBackground>
      {!!displayArrow && (
        <View style={styles.arrow}>
          <RightArrow />
        </View>
      )}
      {!!Icon && <View style={styles.icon}>{Icon}</View>}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: BUTTON_HEIGHT,
  },
  imageContainer: {
    borderRadius: 5,
    overflow: 'hidden',
    height: BUTTON_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    resizeMode: 'contain',
    backgroundColor: 'transparent',
  },
  containerBorder: {
    borderWidth: 2,
    borderColor: '#832EA1',
  },
  button: {
    fontSize: 14,
    color: '#832EA1',
    fontFamily: 'MaisonNeue-Bold',
  },
  arrow: {
    position: 'absolute',
    right: 25,
    top: 15,
  },
  icon: {
    position: 'absolute',
    left: 18,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
})

export default LabelButton
