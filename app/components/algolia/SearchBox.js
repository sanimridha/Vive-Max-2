import React, { useState, useRef, useEffect, useContext } from 'react'
import { StyleSheet, View, TextInput, Keyboard, TouchableOpacity, Text } from 'react-native'
import { connectSearchBox } from 'react-instantsearch-native'
import { SearchBarLeftIcon, NavigatorBackIcon } from 'app/assets/Svg'
import { NavigationContext } from '@react-navigation/native'
import LocationSelectButton from 'app/components/LocationSelectButton'

const SearchBox = props => {
  const { currentRefinement, refine, hideCancelWhenSubmit = true, keyword } = props
  const textInput = useRef('textInput')
  const [cancelVisible, setCancelVisible] = useState(false)
  const navigation = useContext(NavigationContext)

  useEffect(() => {
    refine(keyword)
  }, [keyword])

  const onFocus = () => {
    setCancelVisible(true)
    props.onFocus && props.onFocus(currentRefinement)
  }

  const onSubmitEditing = () => {
    hideCancelWhenSubmit && setCancelVisible(false)
    props.onSubmitEditing && props.onSubmitEditing(currentRefinement)
  }

  const cancel = () => {
    setCancelVisible(false)
    Keyboard.dismiss()
    props.cancel && props.cancel()
  }

  const onChangeText = value => {
    refine(value)
    props.onChangeText && props.onChangeText(value)
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        {/* <NavigatorBackIcon /> */}
      </TouchableOpacity>
      <View style={styles.bar}>
        <View>
          <SearchBarLeftIcon />
        </View>
        <View style={styles.textInputContainer}>
          <TextInput
            ref={textInput}
            numberOfLines={1}
            style={styles.input}
            value={currentRefinement}
            onChangeText={onChangeText}
            onFocus={onFocus}
            onSubmitEditing={onSubmitEditing}
            autoCapitalize="none"
            returnKeyType="search"
            placeholder="Search"
            clearButtonMode="always"
            placeholderTextColor="rgba(18, 22, 45, 0.3)"
          />
        </View>
        <View style={styles.locationContainer}>
          <LocationSelectButton fromScreen="search" />
        </View>
      </View>
      {cancelVisible ? (
        <TouchableOpacity onPress={() => cancel()}>
          <Text style={styles.cancel}>Cancel</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    paddingRight: 12,
    paddingBottom: 16,
    paddingTop: 4,
    backgroundColor: 'white',
  },
  bar: {
    flex: 1,
    height: 36,
    backgroundColor: 'rgba(18, 22, 45, 0.05)',
    borderRadius: 10,
    paddingLeft: 12,
    paddingRight: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInputContainer: {
    flex: 1,
    marginLeft: 7,
    justifyContent: 'center',
  },
  locationContainer: {
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 6,
    borderLeftWidth: 1,
    borderLeftColor: '#c4c4c4',
  },
  input: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
    paddingTop: 0,
    paddingBottom: 0,
    textAlignVertical: 'center',
  },
  cancel: {
    marginLeft: 13,
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    lineHeight: 27,
    color: '#12162D',
  },
  backButton: {
    // paddingHorizontal: 18,
    paddingLeft: 10,
    paddingVertical: 10,
  },
})

const ConnectedSearchBox = connectSearchBox(SearchBox)

// eslint-disable-next-line react/display-name
export default props => {
  return <ConnectedSearchBox {...props} />
}
