import React, { useState, useEffect } from 'react'
import { View, StyleSheet, Text, TextInput, Platform } from 'react-native'

export const InputType = {
  email: 'email',
  password: 'password',
}

export const Input = props => {
  const {
    type,
    title,
    placeHolder,
    style,
    textStyle,
    onChangeText,
    errorText,
    initialValue,
    ...other
  } = props
  const [inputText, setInputText] = useState(initialValue || '')

  useEffect(() => {
    onChangeText && onChangeText(inputText)
  }, [inputText])

  const render = () => {
    return (
      <View style={[styles.baseView, style]}>
        <Text style={styles.title}>{title}</Text>
        <View style={[styles.inputFrame, { borderColor: errorText ? '#E23030' : '#EDEFF4' }]}>
          <TextInput
            secureTextEntry={type == InputType.password}
            keyboardType={type == InputType.email ? 'email-address' : 'default'}
            style={[styles.textInput, textStyle]}
            placeholder={placeHolder}
            autoCapitalize={'none' || props.autoCapitalize}
            placeholderTextColor="#5E5F71"
            onChangeText={text => {
              setInputText(text)
            }}
            {...other}
          >
            {inputText}
          </TextInput>
        </View>
        {!!errorText && <Text style={styles.errorText}>{errorText}</Text>}
      </View>
    )
  }

  return render()
}

const inputStyle =
  Platform.OS === 'android'
    ? {
        paddingTop: 0,
        paddingBottom: 0,
        textAlignVertical: 'center',
      }
    : {}

const styles = StyleSheet.create({
  baseView: {
    backgroundColor: 'transparent',
  },
  title: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
    lineHeight: 20,
  },
  errorText: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#E23030',
    lineHeight: 20,
    marginTop: 8,
  },
  textInput: {
    flex: 1,
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#5E5F71',
    ...inputStyle,
  },
  inputFrame: {
    backgroundColor: 'white',
    marginTop: 8,
    width: '100%',
    height: 44,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#EDEFF4',
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 16,
    paddingRight: 16,
    alignItems: 'stretch',
  },
})
