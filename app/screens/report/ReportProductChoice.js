import React from 'react'
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import Line from '../../components/Line'
import { ReportStyles } from '../../assets/Styles'
import SingleCardChoice from '../../components/SingleCardChoice'
import { productTypeData } from '../../constants/Data'
import _ from 'lodash'

const SpecificCell = props => {
  return (
    <TouchableOpacity
      style={[
        styles.specificCell,
        props.focused ? styles.specificCellFocused : styles.specificCellUnFocused,
      ]}
      onPress={() => props.onPress(props.type)}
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

const ReportProductChoice = props => {
  const { selectedProduct, noSpecific = false } = props

  const onSelectedChanged = selectedData => {
    props.onProductSelected(selectedData)
  }

  const handleSpecificCardClick = type => {
    const product = _.cloneDeep(selectedProduct)
    Object.keys(product[Object.keys(product)[0]].specific).forEach(key => {
      const item = product[Object.keys(product)[0]].specific[key]
      if (key == type) {
        item.isSelected = !item.isSelected
      } else {
        item.isSelected = false
      }
    })
    props.onProductSelected(product)
  }

  const renderSpecificView = () => {
    if (selectedProduct && Object.keys(selectedProduct).length > 0) {
      const specific = selectedProduct[Object.keys(selectedProduct)[0]].specific

      return (
        Object.keys(specific).length > 0 && (
          <View>
            <Line style={styles.line} />
            <Text style={[ReportStyles.title, props.specificTitleStyle, { marginTop: 16 }]}>
              Specific
            </Text>
            <View style={styles.specificContent}>
              {Object.keys(specific).map((item, index) => {
                return (
                  <SpecificCell
                    key={index}
                    type={item}
                    label={specific[item].name}
                    onPress={handleSpecificCardClick}
                    focused={specific[item].isSelected == true}
                  />
                )
              })}
            </View>
          </View>
        )
      )
    }
  }

  return (
    <View style={[styles.container, props.style]}>
      <SingleCardChoice
        type={'product'}
        data={productTypeData}
        onSelectedChanged={onSelectedChanged}
        selectedData={selectedProduct || {}}
        single={false}
      />
      {!noSpecific && renderSpecificView()}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginBottom: 20,
  },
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
  specificContent: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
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

export default ReportProductChoice
