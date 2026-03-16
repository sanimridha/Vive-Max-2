import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import DropDownPicker from '../../../components/DropDownPicker'
import _ from 'lodash'

const integerData = Array.from({ length: 999 }, (_, k) => k)
const fractionData = ['0', '1/6', '1/4', '1/3', '1/2', '2/3', '3/4', '5/6']

const Piece = props => {
  const [index, setIndex] = useState(1)
  const [fractionIndex, setFractionIndex] = useState(0)
  const [pieceDetailData, setPieceDetailData] = useState([])
  const [warningVisible, setWarningVisible] = useState(false)

  const { cannabinoids, unit, product } = props

  const type = product?.product_type?.type

  const onClose = (integerIndex, fractionIndex) => {
    setIndex(integerIndex)
    setFractionIndex(fractionIndex)
    onChange(integerIndex, fractionIndex)
  }

  const onCloseContent = index => {
    const integerIndex = parseInt(index / fractionData.length)
    const fractionIndex = index % fractionData.length
    setIndex(integerIndex)
    setFractionIndex(fractionIndex)
    onChange(integerIndex, fractionIndex)
  }

  const onChange = (integerIndex, fractionIndex) => {
    var dict = _.assign({}, ...cannabinoids)
    _.keys(dict).map(key => {
      dict[key] = parseFloat(
        (
          integerData[integerIndex] * dict[key] +
          eval(fractionData[fractionIndex]) * dict[key]
        ).toFixed(1),
      )
    })

    const data = {
      integer: integerData[integerIndex],
      ...dict,
    }
    const fraction = fractionData[fractionIndex]

    if (fraction != 0) {
      data.fraction = {
        numerator: fraction.split('/')[0],
        denominator: fraction.split('/')[1],
      }
    }
    setWarningVisible(integerIndex == 0 && fractionIndex == 0)
    props.onChange(data)
  }

  useEffect(() => {
    const data = []
    let firstTypeValue = _.values(cannabinoids[0])[0]
    let secondTypeValue = _.values(cannabinoids[1])[0]
    if (cannabinoids.length >= 2) {
      integerData.forEach(item => {
        fractionData.forEach(fraction => {
          const firstValue = (item * firstTypeValue + eval(fraction) * firstTypeValue).toFixed(1)
          const secondValue = (item * secondTypeValue + eval(fraction) * secondTypeValue).toFixed(1)
          data.push(firstValue + '/' + secondValue + ' mg')
        })
      })
    } else {
      integerData.forEach(item => {
        fractionData.forEach(fraction => {
          data.push((item * firstTypeValue + eval(fraction) * firstTypeValue).toFixed(1) + ' mg')
        })
      })
    }
    setIndex(1)
    setFractionIndex(0)
    setPieceDetailData(data)
  }, [product])

  const render = () => {
    return (
      <View style={styles.row}>
        <DropDownPicker
          // eslint-disable-next-line
          style={{ marginTop: 24, width: type == 'dontknow' ? '100%' : '44%' }}
          rightData={fractionData}
          defaultIndex={index}
          defaultRightIndex={fractionIndex}
          modalTitle="Dose"
          title="Pieces"
          unit="Pieces"
          list={integerData}
          type="select"
          onClose={onClose}
          warningVisible={warningVisible}
        />
        {type == 'dontknow' ? null : (
          <>
            <View style={styles.textContainer}>
              <Text style={styles.or}>Or</Text>
            </View>
            <DropDownPicker
              style={{ marginTop: 24, width: '44%', justifyContent: 'flex-end' }}
              defaultIndex={index * fractionData.length + fractionIndex}
              modalTitle="Dose"
              title={unit}
              unit={unit}
              list={pieceDetailData}
              type="select"
              onClose={onCloseContent}
              warningVisible={warningVisible}
            />
          </>
        )}
      </View>
    )
  }

  return render()
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textContainer: {
    justifyContent: 'flex-start',
    marginTop: 64,
  },
  or: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 16,
  },
})

export default Piece
