import turf from '@turf/distance'

export const calculatePoints = (position1, position2) => {
  if (!position1 || !position2) {
    return 0
  }

  const point1 = {
    type: 'Feature',
    properties: {},
    geometry: {
      type: 'Point',
      coordinates: [position1.longitude, position1.latitude],
    },
  }

  const point2 = {
    type: 'Feature',
    properties: {},
    geometry: {
      type: 'Point',
      coordinates: [position2.longitude, position2.latitude],
    },
  }
  const distance = turf(point1, point2, 'miles').toFixed(1)

  return distance
}
