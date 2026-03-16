import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import DropDownPicker from '../../../components/DropDownPicker'
import _ from 'lodash'

const integerData = Array.from({ length: 999 }, (_, k) => k)
const fractionData = ['0', '1/6', '1/4', '1/3', '1/2', '2/3', '3/4', '5/6']

const Bottle = props => {
  const [index, setIndex] = useState(1)
  const [fractionIndex, setFractionIndex] = useState(0)
  const [pieceDetailData, setPieceDetailData] = useState([])
  const [warningVisible, setWarningVisible] = useState(false)
  const { cannabinoids, unit, product } = props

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
    integerData.forEach(item => {
      fractionData.forEach(fraction => {
        if (unit) {
          if (!unit.includes('THC')) {
            data.push((item * product.CBD + eval(fraction) * product.CBD).toFixed(1) + ' mg')
          }
          if (!unit.includes('CBD')) {
            data.push((item * product.THC + eval(fraction) * product.THC).toFixed(1) + ' mg')
          }
          if (unit.includes('THC') && unit.includes('CBD')) {
            data.push(
              (item * product.THC + eval(fraction) * product.THC).toFixed(1) +
                '/' +
                (item * product.CBD + eval(fraction) * product.CBD).toFixed(1) +
                ' mg',
            )
          }
        }
      })
    })
    setIndex(1)
    setFractionIndex(0)
    setPieceDetailData(data)
  }, [product])

  const render = () => {
    return (
      <View style={styles.row}>
        <DropDownPicker
          style={{ marginTop: 24, width: '44%' }}
          rightData={fractionData}
          defaultIndex={index}
          defaultRightIndex={fractionIndex}
          modalTitle="Dose"
          title="Bottles"
          unit="Bottles"
          list={integerData}
          type="select"
          onClose={onClose}
          warningVisible={warningVisible}
        />
        {unit && (
          <>
            <View style={styles.textContainer}>
              <Text style={styles.or}>Or</Text>
            </View>
            <DropDownPicker
              style={{ marginTop: 24, width: '44%' }}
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

export default Bottle
