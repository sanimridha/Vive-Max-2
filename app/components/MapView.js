import React, { useEffect, useRef } from 'react'
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps'
import { PinIcon } from 'app/assets/Svg'

const initialRegion = {
  // Default Region
  latitude: 37.78825,
  longitude: -122.4324,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
}

const DEFAULT_PADDING = { top: 40, right: 40, bottom: 40, left: 40 }

const Map = props => {
  const map = useRef('map')

  useEffect(() => {
    const timer = setTimeout(() => {
      if (map.current) {
        if (props.markers.length > 0) {
          map.current.fitToCoordinates(props.markers, {
            edgePadding: DEFAULT_PADDING,
            animated: false,
          })
        }
      }
    }, 1000)

    return () => {
      clearTimeout(timer)
    }
  }, [])

  const renderMarkers = () => {
    return props.markers.map((marker, index) => {
      return (
        <MapView.Marker
          key={index}
          identifier={`${marker.id}`}
          title={marker.name}
          coordinate={marker}
        >
          <PinIcon />
        </MapView.Marker>
      )
    })
  }

  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      ref={map}
      minZoomLevel={13}
      maxZoomLevel={17}
      style={{ flex: 1 }}
      region={initialRegion}
      showsUserLocation
      showsIndoors={false}
    >
      {renderMarkers()}
    </MapView>
  )
}

export default Map
