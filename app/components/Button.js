import React, { useState, useRef } from 'react'
import { useOnUnmount } from '../hooks/BasicHooks'
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native'
import * as Progress from 'react-native-progress'
import { RightArrow, ShareIcon, FindStoreIcon } from 'app/assets/Svg'

const BUTTON_HEIGHT = 44

const Button = props => {
  const refUnmount = useRef(false)
  const { displayArrow = true, displayCustomIcon, displayOutline } = props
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

  return (
    <TouchableOpacity
      style={[styles.container, props.style]}
      onPress={click}
      disabled={loading || props.disabled}
    >
      <ImageBackground
        style={[
          styles.imageContainer,
          props.disabled && styles.disabled,
          displayOutline && styles.outline,
        ]}
      >
        {loading ? (
          <Progress.Circle
            style={{ alignSelf: 'center' }}
            color="white"
            size={30}
            indeterminate={true}
          />
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              {...props}
              style={[styles.button, displayOutline && styles.outlineText, props.labelStyle]}
            >
              {props.children}
            </Text>
            {displayCustomIcon == 'shareApp' && (
              <View style={styles.shareApp}>
                <ShareIcon scale={0.67} strokeWidth={3} />
              </View>
            )}
            {displayCustomIcon == 'findStore' && (
              <View style={styles.findStore}>
                <FindStoreIcon />
              </View>
            )}
          </View>
        )}
      </ImageBackground>
      {displayArrow && (
        <View style={styles.arrow}>
          <RightArrow />
        </View>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    height: BUTTON_HEIGHT,
  },
  imageContainer: {
    borderRadius: 5,
    height: BUTTON_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    resizeMode: 'contain',
    backgroundColor: '#832EA1',
    shadowColor: 'rgba(131, 46, 161, 0.25)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 25,
  },
  disabled: {
    backgroundColor: '#C3C5CB',
    shadowColor: 'transparent',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#832EA1',
  },
  button: {
    fontSize: 14,
    color: '#FFFFFF',
    fontFamily: 'MaisonNeue-Bold',
    textAlign: 'center',
  },
  outlineText: {
    color: '#832EA1',
  },
  arrow: {
    position: 'absolute',
    right: 25,
    top: 15,
  },
  shareApp: {
    marginLeft: 16,
    marginTop: -3,
  },
  findStore: {
    marginLeft: 7,
    marginTop: -2,
  },
})

export default Button
