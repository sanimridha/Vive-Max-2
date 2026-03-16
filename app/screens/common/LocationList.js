import React, { useState, useContext, useEffect } from 'react'
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Platform,
  Linking,
} from 'react-native'
import SafeAreaView from 'react-native-safe-area-view'
import { openSettings, RESULTS } from 'react-native-permissions'
import { states } from 'app/constants/Data'
import { SearchBarLeftIcon, CheckIcon } from 'app/assets/Svg'
import { Context } from 'app/contexts/Context'
import { getFilterKeys } from 'app/utils/Filter'
import { checkLocation, requestLocation } from '../../utils/Location'
import EnableLocationModal from '../../components/EnableLocationModal'
import { MixpanelInstance } from '../../../Analytics'
import { setCurrentLocation } from '../../utils/Storage'

const LocationList = props => {
  const { route, navigation } = props
  const { fromScreen } = route.params
  const { filterKey, actionType } = getFilterKeys(fromScreen)

  const [searchValue, setSearchValue] = useState('')
  const [statesList, setStatesList] = useState(states)
  // const [enableLocationModalVisible, setEnableLocationModalVisible] = useState(false)

  const { dispatch, util } = useContext(Context)
  const filter = util[filterKey]
  let locationState = util.locationState

  const selectedState = filter.location_state || locationState

  const onChangeText = value => {
    if (!value) setStatesList(states)

    setSearchValue(value)
    setStatesList(
      statesList.filter(s => {
        return (
          s.name.toLowerCase().includes(value.toLowerCase()) ||
          s.abbreviation.toLowerCase().includes(value.toLowerCase())
        )
      }),
    )
  }

  const selectLocation = state => async () => {
    await setCurrentLocation({
      ...filter,
      coordinates: state.abbreviation,
      location_state: state.abbreviation,
    })
    dispatch({
      type: 'SET_CURRENT_LOCATION',
      payload: {
        ...filter,
        coordinates: state.abbreviation,
        location_state: state.abbreviation,
      },
    })
    navigation.pop()
  }

  return (
    <SafeAreaView style={styles.baseView}>
      <>
        <View style={styles.searchBar}>
          <View>
            <SearchBarLeftIcon />
          </View>
          <View style={styles.textInputContainer}>
            <TextInput
              numberOfLines={1}
              style={styles.input}
              value={searchValue}
              onChangeText={onChangeText}
              autoCapitalize="none"
              returnKeyType="search"
              placeholder="Search"
              clearButtonMode="always"
              placeholderTextColor="rgba(18, 22, 45, 0.3)"
            />
          </View>
        </View>
        <ScrollView style={styles.listContainer}>
          {statesList.map((state, index) => (
            <TouchableOpacity
              key={`${index}`}
              style={styles.button}
              onPress={selectLocation(state)}
            >
              <Text style={styles.text}>{state.name}</Text>
              {selectedState &&
                selectedState.toLowerCase() === state.abbreviation.toLowerCase() && <CheckIcon />}
            </TouchableOpacity>
          ))}
        </ScrollView>
        {/* {enableLocationModalVisible && (
          <EnableLocationModal
            testID="location-modal"
            toNext={() => toNext()}
            notNow={() => notNow()}
          />
        )} */}
      </>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  baseView: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#F3F5F9',
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  text: {
    color: '#5E5F71',
    fontSize: 14,
    fontFamily: 'MaisonNeue-Book',
  },
  searchBar: {
    height: 36,
    backgroundColor: 'rgba(18, 22, 45, 0.05)',
    borderRadius: 10,
    paddingLeft: 12,
    paddingRight: 6,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  textInputContainer: {
    flex: 1,
    marginLeft: 7,
    justifyContent: 'center',
  },
  input: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
    paddingTop: 0,
    paddingBottom: 0,
    textAlignVertical: 'center',
  },
  button: {
    paddingVertical: 15,
    borderBottomColor: '#e3e3e3',
    borderBottomWidth: 1,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listContainer: {
    borderTopColor: '#e3e3e3',
    borderTopWidth: 1,
  },
})

export default LocationList
