import React from 'react'
import { View, StyleSheet, Text, Modal } from 'react-native'
import Button from 'app/components/Button'
import LabelButton from 'app/components/LabelButton'

const ConfirmModal = props => {
  return (
    <Modal visible={props.visible} animationType="fade" transparent={true}>
      <View style={styles.modalContainer}>
        <View style={styles.container}>
          <Text style={[styles.title, props.titleStyle]}>{props.title}</Text>
          <Text style={styles.label}>{props.label}</Text>
          <Button displayArrow={false} onClick={props.actionYes}>
            {props.positive}
          </Button>
          {props.negative && (
            <LabelButton style={{ marginTop: 10 }} onClick={props.actionNo}>
              {props.negative}
            </LabelButton>
          )}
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
    paddingHorizontal: 24,
  },
  container: {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
    padding: 24,
    width: '100%',
  },
  title: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 16,
    color: '#12162D',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  label: {
    marginTop: 20,
    fontSize: 14,
    color: '#5E5F72',
    lineHeight: 20,
    paddingHorizontal: 20,
    fontFamily: 'MaisonNeue-Book',
    textAlign: 'center',
    marginBottom: 30,
  },
})

export default ConfirmModal
