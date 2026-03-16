import React from 'react'
import { StyleSheet, View, Modal, TouchableOpacity, FlatList, Text } from 'react-native'
import { CloseModalIcon } from '../../assets/Svg'
import { windowWidth } from '../../constants/Layout'
import _ from 'lodash'
import { cannabinoidsData } from '../../constants/Data'

const SeeAllCannabinoidsModal = props => {
  const { visible, data } = props

  const onClose = () => {
    props.onClose()
  }

  const Item = props => {
    const { title, value } = props

    return (
      <>
        <View style={styles.item}>
          <Text style={styles.key}>{title}</Text>
          <Text style={styles.key}>{value}mg</Text>
        </View>
        <View style={styles.separator} />
      </>
    )
  }

  return (
    <Modal visible={visible} animationType="fade" transparent={true}>
      <View style={styles.modalContainer}>
        <View style={styles.bg}>
          <Text style={styles.title}>All Cannabinoids</Text>
          <View style={styles.separator} />
          <TouchableOpacity style={styles.close} onPress={onClose}>
            <CloseModalIcon />
          </TouchableOpacity>
          <FlatList
            style={styles.list}
            data={_.sortBy(data, _.keys(cannabinoidsData))}
            renderItem={({ item }) => <Item title={_.keys(item)[0]} value={_.values(item)[0]} />}
            keyExtractor={(_, index) => 'key' + index}
          />
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0000007F',
    flex: 1,
    borderRadius: 10,
  },
  close: {
    position: 'absolute',
    width: 50,
    height: 50,
    top: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bg: {
    padding: 5,
    borderRadius: 10,
    width: windowWidth * 0.88,
    backgroundColor: 'white',
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  key: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 12,
    color: '#2E2E2C',
    lineHeight: 20,
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    lineHeight: 28,
    color: '#12162D',
    textAlign: 'center',
    marginVertical: 16,
  },
  separator: {
    height: 1,
    backgroundColor: '#EDEDED',
    marginHorizontal: 10,
  },
  list: {
    paddingBottom: 30,
  },
})

export default SeeAllCannabinoidsModal
