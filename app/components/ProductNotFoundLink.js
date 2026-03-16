import React, { useState, useContext } from 'react'
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import { MixpanelInstance } from '../../Analytics'
import Modal from 'react-native-modal'
import { windowWidth, windowHeight } from 'app/constants/Layout'
import AddProductScreen from 'app/screens/product/AddProductScreen'
import NewProductScreen from 'app/screens/report/NewProductScreen'
import { CloseModalIcon, NavigatorBackIcon } from 'app/assets/Svg'
import DeviceInfo from 'react-native-device-info'
import { Context } from 'app/contexts/Context'
import { NavigationContext } from '@react-navigation/native'

const ProductNotFoundLink = ({ screen }) => {
  const [activeModal, setActiveModal] = useState('')
  const [startAnimation, setStartAnimation] = useState('slideInUp')
  const { user, dispatch } = useContext(Context)
  const navigation = useContext(NavigationContext)
  const mixpanel = MixpanelInstance

  const onPressStart = () => {
    mixpanel.track('SubmitReport_BrandNotListed')
    if (user && user.id) {
      setActiveModal('start')
    } else {
      dispatch({
        type: 'SET_GOING_SCENE',
        payload: {
          data: screen === 'report' ? 'ReportSearchProduct' : 'Search',
          // params: data
        },
      })
      navigation.navigate('Onboard', {
        fromScreen: screen === 'report' ? 'ReportSearchProduct' : 'Search',
      })
    }
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => onPressStart()}>
        <Text style={styles.label}>Want to add a new product?</Text>
      </TouchableOpacity>
      {activeModal === 'start' && (
        <Modal
          isVisible={true}
          backdropOpacity={0.5}
          deviceWidth={windowWidth}
          style={styles.modalRoot}
          animationIn={startAnimation}
        >
          <View style={[styles.modal, { width: windowWidth }]}>
            <TouchableOpacity
              style={styles.close}
              onPress={() => {
                setActiveModal('')
                setStartAnimation('slideInUp')
              }}
            >
              <CloseModalIcon />
            </TouchableOpacity>
            <AddProductScreen
              onNext={() => {
                setActiveModal('form')
                setStartAnimation('slideInLeft')
              }}
            />
          </View>
        </Modal>
      )}

      {activeModal === 'form' && (
        <Modal
          isVisible={true}
          backdropOpacity={0.5}
          deviceWidth={windowWidth}
          style={styles.modalRoot}
          animationIn="slideInRight"
        >
          <View style={[styles.modal, { width: windowWidth }]}>
            <View style={styles.top}>
              <TouchableOpacity
                onPress={() => {
                  setActiveModal('start')
                }}
              >
                <NavigatorBackIcon />
              </TouchableOpacity>
            </View>
            <NewProductScreen onClose={() => setActiveModal('')} screen={screen} />
          </View>
        </Modal>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 14,
    textAlign: 'center',
    paddingTop: 20,
    backgroundColor: 'transparent',
    color: '#832EA1',
    textDecorationLine: 'underline',
  },
  modalRoot: {
    marginHorizontal: 0,
    justifyContent: 'flex-end',
  },
  modal: {
    height: windowHeight - (DeviceInfo.hasNotch() ? 60 : 80),
    borderRadius: 10,
    alignItems: 'center',
    position: 'relative',
    marginBottom: DeviceInfo.hasNotch() ? -25 : 0,
    backgroundColor: '#F3F5F9',
  },
  close: {
    position: 'absolute',
    zIndex: 1,
    width: 28,
    height: 28,
    top: 30,
    left: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  top: {
    display: 'flex',
    justifyContent: 'flex-start',
    width: '100%',
    paddingHorizontal: 24,
    marginTop: 24,
  },
})

export default ProductNotFoundLink
