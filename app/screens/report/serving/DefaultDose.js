import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import DropDownPicker from '../../../components/DropDownPicker'

const DefaultDose = props => {
  const { title, type } = props

  const renderPicker = () => {
    switch (type) {
      case 'Puffs':
      case 'Dabs':
        return (
          <>
            <DropDownPicker
              style={{ flex: 1, marginTop: 24 }}
              disabled={true}
              showDefault
              modalTitle={'Select ' + type}
              title={title || 'Dose'}
            />
          </>
        )
      case 'cannabinoids':
        return (
          <>
            <DropDownPicker
              style={{ flex: 1, marginTop: 24 }}
              disabled={true}
              showDefault
              modalTitle={'Select'}
              title="Cannabinoids"
            />
          </>
        )
      case 'mixed':
        return (
          <>
            <DropDownPicker
              style={{ width: '44%', marginTop: 24 }}
              disabled={true}
              showDefault
              modalTitle={'Select'}
              title={title || 'Dose'}
            />
            <View style={styles.textContainer}>
              <Text style={styles.or}>Or</Text>
            </View>
            <DropDownPicker
              style={{ width: '44%', marginTop: 24 }}
              disabled={true}
              showDefault
              modalTitle={'Select'}
              title="Cannabinoids"
            />
          </>
        )
    }
  }

  const render = () => {
    return <View style={styles.row}>{renderPicker()}</View>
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

export default DefaultDose
