import React, { useEffect, useState } from 'react'
import { View, StyleSheet } from 'react-native'
import DropDownPicker from '../../../components/DropDownPicker'
import _ from 'lodash'

const mgData = Array.from({ length: 99 }, (_, k) => k + 1)

const Mg = props => {
  const [index, setIndex] = useState(0)
  const [mgDetailData, setMgDetailData] = useState([])
  const { cannabinoids, unit, product } = props

  useEffect(() => {
    var data = []
    if (cannabinoids.length >= 2) {
      data = mgData.map(
        item =>
          (item * _.values(cannabinoids[0])[0]).toFixed(1) +
          '/' +
          (item * _.values(cannabinoids[1])[0]).toFixed(1) +
          ' mg',
      )
    } else {
      data = mgData.map(item => (item * _.values(cannabinoids[0])[0]).toFixed(1) + ' mg')
    }
    setIndex(0)
    setMgDetailData(data)
  }, [product])

  const onClose = index => {
    var dict = _.assign({}, ...cannabinoids)
    _.keys(dict).map(key => {
      dict[key] = parseFloat((mgData[index] * dict[key]).toFixed(1))
    })

    setIndex(index)
    props.onChange({
      ...dict,
    })
  }

  const render = () => {
    return (
      <View style={styles.baseView}>
        <DropDownPicker
          style={{ marginTop: 24 }}
          defaultIndex={index}
          modalTitle="Dose"
          title={unit}
          unit={unit}
          list={mgDetailData}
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
  },
})

export default Mg
