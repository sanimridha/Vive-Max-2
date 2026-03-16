import React, { useState, useEffect } from 'react'
import { View, StyleSheet, Text } from 'react-native'
import DropDownPicker from '../../../components/DropDownPicker'
import _ from 'lodash'

const patchData = Array.from({ length: 999 }, (_, k) => k + 1)

const Patch = props => {
  const [index, setIndex] = useState(0)
  const [patchDetailData, setPatchDetailData] = useState([])
  const { cannabinoids, unit, product } = props

  useEffect(() => {
    var data = []
    if (cannabinoids.length >= 2) {
      data = patchData.map(
        item =>
          (item * _.values(cannabinoids[0])[0]).toFixed(1) +
          '/' +
          (item * _.values(cannabinoids[1])[0]).toFixed(1) +
          ' mg',
      )
    } else {
      data = patchData.map(item => (item * _.values(cannabinoids[0])[0]).toFixed(1) + ' mg')
    }
    setIndex(0)
    setPatchDetailData(data)
  }, [product])

  const onClose = index => {
    var dict = _.assign({}, ...cannabinoids)
    _.keys(dict).map(key => {
      dict[key] = parseFloat((patchData[index] * dict[key]).toFixed(1))
    })

    setIndex(index)
    props.onChange({
      integer: patchData[index],
      ...dict,
    })
  }

  const render = () => {
    return (
      <View style={styles.row}>
        <DropDownPicker
          style={{ marginTop: 24, width: '44%' }}
          modalTitle="Dose"
          title="Patches"
          unit="Patches"
          defaultIndex={index}
          list={patchData}
          type="select"
          onClose={onClose}
        />
        <View style={styles.textContainer}>
          <Text style={styles.or}>Or</Text>
        </View>
        <DropDownPicker
          style={{ marginTop: 24, width: '44%' }}
          modalTitle="Dose"
          title={unit}
          unit={unit}
          defaultIndex={index}
          list={patchDetailData}
          type="select"
          onClose={onClose}
        />
      </View>
    )
  }

  return render()
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  textContainer: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  or: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 16,
  },
})

export default Patch
