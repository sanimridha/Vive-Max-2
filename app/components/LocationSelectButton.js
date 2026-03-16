import React, { useContext } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { NavigationContext } from '@react-navigation/native'
import { Context } from 'app/contexts/Context'
import { LocationMarkerIcon } from 'app/assets/Svg'
import { getFilterKeys } from 'app/utils/Filter'

const LocationSelectButton = props => {
  const { fromScreen, markerPosition, hasBorder } = props

  const navigation = useContext(NavigationContext)
  const { util } = useContext(Context)

  const { filterKey } = getFilterKeys(fromScreen)
  const filter = util[filterKey]
  const locationState = util.locationState

  const state = locationState

  const goToLocationList = () => {
    navigation.navigate('LocationList', { fromScreen })
  }

  return (
    <TouchableOpacity onPress={goToLocationList}>
      <View
        style={[
          styles.location,
          {
            borderWidth: hasBorder ? 1 : 0,
          },
        ]}
      >
        {markerPosition === 'left' && <LocationMarkerIcon />}
        <Text
          style={[
            styles.locationText,
            {
              marginRight: markerPosition === 'left' ? 0 : 4,
              marginLeft: markerPosition === 'left' ? 4 : 0,
            },
          ]}
        >
          {state ? state : 'ALL'}
        </Text>
        {markerPosition !== 'left' && <LocationMarkerIcon />}
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  location: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 6,
    borderColor: '#00000019',
    borderRadius: 5,
  },
  locationText: {
    marginRight: 4,
  },
})

export default LocationSelectButton
