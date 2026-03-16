import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import Line from '../../components/Line'
import { ReportStyles } from '../../assets/Styles'
import MultipleCardChoice from '../../components/MultipleCardChoice'
import SingleCardChoice from 'app/components/SingleCardChoice'
import { productTypeData } from '../../constants/Data'
import _ from 'lodash'
import { dontKnowFormatter } from '../../utils/Formatters'

export const SpecificCell = props => {
  return (
    <TouchableOpacity
      style={[
        styles.specificCell,
        props.focused ? styles.specificCellFocused : styles.specificCellUnFocused,
      ]}
      onPress={props.onPress}
    >
      <Text
        style={[
          styles.specificLabel,
          props.focused ? styles.specificLabelFocused : styles.specificLabelUnFocused,
        ]}
      >
        {props.label}
      </Text>
    </TouchableOpacity>
  )
}

const ProductChoice = props => {
  const { multiple = true } = props

  const [selectedProduct, setSelectedProduct] = useState(props.product)
  const [specific, setSpecific] = useState(props.specific)

  useEffect(() => {
    setSelectedProduct(props.product)
    setSpecific(props.specific)
  }, [props.product, props.specific])

  const onSelectedChanged = data => {
    var temp = { ...data }
    if (_.last(_.keys(data)) == 'dontknow') {
      temp = { dontknow: { name: 'I don’t know', specific: {} } }
    } else {
      const newType = _.keys(temp).reduce((object, key) => {
        if (key !== 'dontknow') {
          object[key] = temp[key]
        }

        return object
      }, {})
      temp = newType
    }

    var allSubSpecific = []
    _.keys(temp).forEach(item => {
      allSubSpecific = allSubSpecific.concat([..._.keys(productTypeData[item].specific)])
    })

    var finalSpecific = specific
    _.remove(finalSpecific, item => !_.includes(allSubSpecific, item))

    _.keys(temp).forEach(item => {
      _.keys(temp[item].specific).forEach(key => {
        temp[item].specific[key].isSelected = _.includes(finalSpecific, key)
      })
    })

    setSelectedProduct(temp)
    props.onProductSelected(temp)
    props.onSpecificSelected(finalSpecific)
  }

  const handleSpecificCardClick = (productType, specificKey) => {
    const product = _.cloneDeep(selectedProduct)
    _.keys(product[productType].specific).forEach(item => {
      if (item == specificKey) {
        product[productType].specific[item].isSelected =
          !product[productType].specific[item].isSelected
        var temp = specific
        if (product[productType].specific[item].isSelected) {
          if (multiple) {
            temp = _.concat(specific, specificKey)
            setSpecific(specific.concat(specificKey))
          } else {
            temp = [specificKey]
            setSpecific([specificKey])
          }
        } else {
          if (multiple) {
            temp = _.filter(specific, item => item != specificKey)
            setSpecific(temp)
          } else {
            temp = []
            setSpecific([])
          }
        }
        props.onSpecificSelected(temp)
      } else {
        if (!multiple) {
          product[productType].specific[item].isSelected = false
        }
      }
    })
    setSelectedProduct(product)
    props.onProductSelected(product)
  }

  const isDontKnowCase = () => {
    return _.includes(_.keys(selectedProduct), 'dontknow')
  }

  const renderSpecificView = () => {
    if (_.keys(selectedProduct).length == 0) {
      return
    }

    return (
      <View>
        <Line style={styles.line} />
        <Text style={[ReportStyles.title, props.specificTitleStyle, { marginTop: 16 }]}>
          Specific
        </Text>
        {_.keys(selectedProduct).map((productKey, typeIndex) => {
          return (
            _.keys(selectedProduct[productKey].specific).length > 0 && (
              <View key={typeIndex}>
                <Text
                  style={{
                    fontFamily: 'MaisonNeue-Medium',
                    fontSize: 14,
                    marginTop: 20,
                  }}
                >
                  {selectedProduct[productKey].name}
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 10 }}>
                  {_.keys(selectedProduct[productKey].specific).map((specificKey, index) => {
                    const specificItem = selectedProduct[productKey].specific[specificKey]

                    return (
                      <SpecificCell
                        key={index}
                        label={specificItem.name}
                        onPress={() => handleSpecificCardClick(productKey, specificKey)}
                        focused={
                          selectedProduct[productKey].specific[specificKey].isSelected == true
                        }
                      />
                    )
                  })}
                </View>
                {typeIndex < selectedProduct.length - 1 && <Line style={{ width: '100%' }} />}
              </View>
            )
          )
        })}
      </View>
    )
  }

  const removeDontKnow = ['matchesProductType', 'product'].includes(props.fromScreen)

  return (
    <View style={props.style}>
      {multiple ? (
        <MultipleCardChoice
          type={'product'}
          style={{ marginBottom: 10 }}
          data={dontKnowFormatter(productTypeData, removeDontKnow)}
          onSelectedChanged={onSelectedChanged}
          selectedData={props.product}
          max={props?.max}
        />
      ) : (
        <SingleCardChoice
          type={'product'}
          style={{ marginBottom: 10, justifyContent: 'center' }}
          data={dontKnowFormatter(productTypeData, removeDontKnow)}
          onSelectedChanged={onSelectedChanged}
          selectedData={props.product}
        />
      )}
      {!isDontKnowCase() && renderSpecificView()}
    </View>
  )
}

const styles = StyleSheet.create({
  line: {
    marginTop: 16,
  },
  specificCell: {
    height: 30,
    paddingHorizontal: 15,
    paddingVertical: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    borderRadius: 15,
    marginVertical: 5,
  },
  specificCellFocused: {
    backgroundColor: '#832EA1',
    borderColor: '#832EA1',
    borderWidth: 1,
  },
  specificCellUnFocused: {
    backgroundColor: '#FFFFFF',
    borderColor: '#EBEBEB',
    borderWidth: 1,
  },
  specificLabel: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
  },
  specificLabelFocused: {
    color: '#FFFFFF',
  },
  specificLabelUnFocused: {
    color: '#5E5F71',
  },
})

export default ProductChoice
