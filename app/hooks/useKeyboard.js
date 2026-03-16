import { useEffect, useState } from 'react'
import { Keyboard, LayoutAnimation, Platform } from 'react-native'

export default (config = {}) => {
  const { useWillShow = false, useWillHide = false } = config
  const [visible, setVisible] = useState(false)
  const showEvent = useWillShow ? 'keyboardWillShow' : 'keyboardDidShow'
  const hideEvent = useWillHide ? 'keyboardWillHide' : 'keyboardDidHide'

  function dismiss() {
    Keyboard.dismiss()
    setVisible(false)
  }

  useEffect(() => {
    function onKeyboardShow() {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.linear)
      setVisible(true)
    }

    function onKeyboardHide() {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.linear)
      setVisible(false)
    }

    let showSubscription
    let hideSubscription

    if (Platform.OS === 'android') {
      showSubscription = Keyboard.addListener(showEvent, onKeyboardShow)
      hideSubscription = Keyboard.addListener(hideEvent, onKeyboardHide)
    }

    return () => {
      if (Platform.OS === 'android') {
        showSubscription.remove()
        hideSubscription.remove()
      }
    }
  }, [useWillShow, useWillHide])

  return [visible, dismiss]
}
