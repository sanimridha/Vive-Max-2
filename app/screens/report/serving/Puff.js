import React, { useState, useEffect } from 'react'
import DropDownPicker from '../../../components/DropDownPicker'
import _ from 'lodash'

const data = Array.from({ length: 99 }, (_, k) => k + 1)

const Puff = props => {
  const [index, setIndex] = useState(2)
  const { cannabinoids, product } = props

  useEffect(() => {
    setIndex(2)
  }, [product])

  const onClose = index => {
    setIndex(index)
    var dict = _.assign({}, ...cannabinoids)
    _.keys(dict).map(key => {
      dict[key] = parseFloat((data[index] * dict[key]).toFixed(1))
    })

    props.onChange({
      integer: data[index],
      ...dict,
    })
  }

  const render = () => {
    return (
      <DropDownPicker
        style={{ marginTop: 24 }}
        defaultIndex={index}
        modalTitle="Dose"
        title="Select your dose:"
        unit="Puffs"
        list={data}
        type="select"
        onClose={onClose}
      />
    )
  }

  return render()
}

export default Puff
